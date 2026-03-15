from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    CollectionViewSet,
    ProductViewSet,
    DealBannerViewSet,
    OrderViewSet,
    NewsletterSubscriptionViewSet,
    SiteSettingsViewSet,
    DealViewSet,
    BundleDiscountViewSet,
)

router = DefaultRouter()
router.register(r"collections", CollectionViewSet)
router.register(r"products", ProductViewSet)
router.register(r"banners", DealBannerViewSet)
router.register(r"orders", OrderViewSet)
router.register(r"newsletter", NewsletterSubscriptionViewSet)
router.register(r"settings", SiteSettingsViewSet)
router.register(r"deals", DealViewSet)
router.register(r"bundle-discounts", BundleDiscountViewSet)

urlpatterns = [
    path("", include(router.urls)),
]
