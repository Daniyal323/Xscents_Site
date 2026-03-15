from rest_framework import viewsets, mixins, generics, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.contrib.auth.models import User

from .models import (
  Collection,
  Product,
  DealBanner,
  Order,
  NewsletterSubscription,
  SiteSettings,
  Deal,
  BundleDiscount,
)
from .serializers import (
  UserSerializer,
  CollectionSerializer,
  ProductSerializer,
  DealBannerSerializer,
  OrderSerializer,
  NewsletterSubscriptionSerializer,
  SiteSettingsSerializer,
  DealSerializer,
  BundleDiscountSerializer,
)

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = UserSerializer


class CollectionViewSet(viewsets.ReadOnlyModelViewSet):
  queryset = Collection.objects.all()
  serializer_class = CollectionSerializer
  lookup_field = "slug"


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
  queryset = Product.objects.select_related().prefetch_related("collections", "deals").all()
  serializer_class = ProductSerializer
  lookup_field = "slug"

  def get_queryset(self):
    qs = super().get_queryset()
    collection_slug = self.request.query_params.get("collection")
    gender = self.request.query_params.get("gender")
    if collection_slug:
      qs = qs.filter(collections__slug=collection_slug)
    if gender:
      qs = qs.filter(gender=gender)
    return qs


class DealBannerViewSet(viewsets.ReadOnlyModelViewSet):
  queryset = DealBanner.objects.filter(active=True)
  serializer_class = DealBannerSerializer
  lookup_field = "id"


from django.core.mail import send_mail
from django.conf import settings

from rest_framework import permissions

class OrderViewSet(viewsets.ModelViewSet):
  queryset = Order.objects.prefetch_related("items__product").all()
  serializer_class = OrderSerializer
  permission_classes = [permissions.AllowAny]

  def perform_create(self, serializer):
    # Save the order First
    order = serializer.save()
    
    # 1. Email to Customer
    customer_subject = f"Order Confirmation - Xscents #{order.id}"
    customer_message = f"Dear {order.name},\n\nThank you for choosing Xscents. Your order (#{order.id}) has been successfully placed for a total of Rs {order.total}.\n\nYour fragrances will be shipped to:\n{order.address}\n{order.city}, {order.postal_code}\n\nWe will notify you once your order ships.\n\nWarm regards,\nThe Xscents Team"
    
    # 2. Email to Admin
    admin_subject = f"NEW ORDER ALERT: #{order.id} - Rs {order.total}"
    admin_message = f"A new order has been placed.\nCustomer: {order.name} ({order.email})\nTotal: Rs {order.total}\nCity: {order.city}\n\nPlease check the Jazzmin admin panel to process shipping."
    
    try:
        # Send Customer Email
        send_mail(
            customer_subject,
            customer_message,
            settings.DEFAULT_FROM_EMAIL,
            [order.email],
            fail_silently=True,
        )
        
        # Send Admin Email (Replace with actual admin email in production)
        send_mail(
            admin_subject,
            admin_message,
            settings.DEFAULT_FROM_EMAIL,
            ['admin@xscents.com'],
            fail_silently=True,
        )
    except Exception as e:
        print(f"Failed to send email notifications: {e}")


class NewsletterSubscriptionViewSet(
  mixins.CreateModelMixin, mixins.ListModelMixin, viewsets.GenericViewSet
):
  queryset = NewsletterSubscription.objects.all()
  serializer_class = NewsletterSubscriptionSerializer


class SiteSettingsViewSet(viewsets.ReadOnlyModelViewSet):
  queryset = SiteSettings.objects.all()
  serializer_class = SiteSettingsSerializer

  def list(self, request, *args, **kwargs):
    # Always return the singleton settings
    settings = SiteSettings.get()
    serializer = self.get_serializer(settings)
    return Response(serializer.data)


class DealViewSet(viewsets.ReadOnlyModelViewSet):
  queryset = Deal.objects.filter(active=True)
  serializer_class = DealSerializer


class BundleDiscountViewSet(viewsets.ReadOnlyModelViewSet):
  queryset = BundleDiscount.objects.filter(active=True)
  serializer_class = BundleDiscountSerializer

