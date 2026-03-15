from django.contrib import admin

from .models import (
  Collection,
  Product,
  DealBanner,
  Order,
  OrderItem,
  Favorite,
  NewsletterSubscription,
  SiteSettings,
  Deal,
  BundleDiscount,
)


@admin.register(Collection)
class CollectionAdmin(admin.ModelAdmin):
  list_display = ("name", "slug")
  prepopulated_fields = {"slug": ("name",)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
  list_display = ("name", "category", "gender", "price", "in_stock", "featured")
  list_filter = ("category", "gender", "in_stock", "featured", "is_new_arrival")
  search_fields = ("name", "slug", "tagline", "description")
  prepopulated_fields = {"slug": ("name",)}
  filter_horizontal = ("collections",)


@admin.register(DealBanner)
class DealBannerAdmin(admin.ModelAdmin):
  list_display = ("title", "location", "cta_text", "cta_url", "active", "sort_order")
  list_filter = ("location", "active")
  list_editable = ("active", "sort_order")


class OrderItemInline(admin.TabularInline):
  model = OrderItem
  extra = 0


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
  list_display = ("id", "email", "status", "total", "created_at")
  list_filter = ("status", "created_at")
  search_fields = ("email", "name", "address", "city", "postal_code", "country")
  inlines = [OrderItemInline]


@admin.register(Favorite)
class FavoriteAdmin(admin.ModelAdmin):
  list_display = ("user", "product", "created_at")
  search_fields = ("user__email", "product__name")


@admin.register(NewsletterSubscription)
class NewsletterSubscriptionAdmin(admin.ModelAdmin):
  list_display = ("email", "created_at")
  search_fields = ("email",)


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
  list_display = ("delivery_charge", "free_delivery_above")

  def has_add_permission(self, request):
    # Only allow one settings row
    return not SiteSettings.objects.exists()

  def has_delete_permission(self, request, obj=None):
    return False


@admin.register(Deal)
class DealAdmin(admin.ModelAdmin):
  list_display = ("name", "discount_percent", "active", "valid_until")
  list_filter = ("active",)
  list_editable = ("active",)
  filter_horizontal = ("products",)



@admin.register(BundleDiscount)
class BundleDiscountAdmin(admin.ModelAdmin):
  list_display = ("label", "min_items", "discount_percent", "active")
  list_editable = ("active",)

