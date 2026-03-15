from rest_framework import serializers
from django.contrib.auth.models import User

from .models import (
  Collection,
  Product,
  DealBanner,
  Order,
  OrderItem,
  NewsletterSubscription,
  SiteSettings,
  Deal,
  BundleDiscount,
)

class UserSerializer(serializers.ModelSerializer):
  class Meta:
    model = User
    fields = ("id", "username", "email", "password")
    extra_kwargs = {"password": {"write_only": True}}

  def create(self, validated_data):
    user = User.objects.create_user(
        username=validated_data['username'],
        email=validated_data['email'],
        password=validated_data['password']
    )
    return user


class CollectionSerializer(serializers.ModelSerializer):
  class Meta:
    model = Collection
    fields = "__all__"


class ProductSerializer(serializers.ModelSerializer):
  collections = CollectionSerializer(many=True, read_only=True)
  image_url = serializers.SerializerMethodField()
  secondary_image_url = serializers.SerializerMethodField()
  deal_discount = serializers.SerializerMethodField()

  def get_image_url(self, obj):
    if obj.image_url:
      request = self.context.get('request')
      if request:
        return request.build_absolute_uri(obj.image_url.url)
      return obj.image_url.url
    return obj.image_link

  def get_secondary_image_url(self, obj):
    if obj.secondary_image_url:
      request = self.context.get('request')
      if request:
        return request.build_absolute_uri(obj.secondary_image_url.url)
      return obj.secondary_image_url.url
    return obj.secondary_image_link

  def get_deal_discount(self, obj):
    # Find the most recent active deal for this product
    active_deal = obj.deals.filter(active=True).order_by('-id').first()
    if active_deal:
      return active_deal.discount_percent
    return None

  class Meta:
    model = Product
    fields = "__all__"


class DealBannerSerializer(serializers.ModelSerializer):
  image_url = serializers.SerializerMethodField()
  image_mobile_url = serializers.SerializerMethodField()

  def get_image_url(self, obj):
    if obj.image_url:
      request = self.context.get('request')
      if request:
        return request.build_absolute_uri(obj.image_url.url)
      return obj.image_url.url
    return obj.image_link

  def get_image_mobile_url(self, obj):
    if obj.image_mobile_url:
      request = self.context.get('request')
      if request:
        return request.build_absolute_uri(obj.image_mobile_url.url)
      return obj.image_mobile_url.url
    return obj.image_mobile_link

  class Meta:
    model = DealBanner
    fields = "__all__"


class OrderItemSerializer(serializers.ModelSerializer):
  product = ProductSerializer(read_only=True)
  product_id = serializers.PrimaryKeyRelatedField(
    queryset=Product.objects.all(), source="product", write_only=True
  )

  class Meta:
    model = OrderItem
    fields = ("id", "product", "product_id", "size_ml", "quantity", "price")


class OrderSerializer(serializers.ModelSerializer):
  items = OrderItemSerializer(many=True)

  class Meta:
    model = Order
    fields = "__all__"

  def create(self, validated_data):
    items_data = validated_data.pop("items")
    order = Order.objects.create(**validated_data)
    for item_data in items_data:
      OrderItem.objects.create(order=order, **item_data)
    return order


class NewsletterSubscriptionSerializer(serializers.ModelSerializer):
  class Meta:
    model = NewsletterSubscription
    fields = "__all__"


class SiteSettingsSerializer(serializers.ModelSerializer):
  class Meta:
    model = SiteSettings
    fields = "__all__"


class DealSerializer(serializers.ModelSerializer):
  class Meta:
    model = Deal
    fields = "__all__"


class BundleDiscountSerializer(serializers.ModelSerializer):
  class Meta:
    model = BundleDiscount
    fields = "__all__"
