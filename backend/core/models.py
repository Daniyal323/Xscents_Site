from django.conf import settings
from django.db import models


class Collection(models.Model):
  """
  Named collection/tag for products, e.g. 'crazy-deals', 'best-seller', 'men', 'oud-collection'.
  """

  slug = models.SlugField(unique=True)
  name = models.CharField(max_length=100)
  description = models.TextField(blank=True)

  class Meta:
    ordering = ["name"]

  def __str__(self) -> str:
    return self.name


class Product(models.Model):
  CATEGORY_CHOICES = [
    ("woody", "Woody"),
    ("floral", "Floral"),
    ("fresh", "Fresh"),
    ("oriental", "Oriental"),
    ("citrus", "Citrus"),
    ("unisex", "Unisex"),
  ]

  GENDER_CHOICES = [
    ("men", "Men"),
    ("women", "Women"),
    ("unisex", "Unisex"),
  ]

  name = models.CharField(max_length=200)
  slug = models.SlugField(unique=True)
  tagline = models.CharField(max_length=255, blank=True)
  description = models.TextField(blank=True)
  
  # Professional Scent Profile
  top_notes = models.CharField(max_length=255, blank=True, help_text="Initial impression- e.g. Bergamot, Lavender")
  heart_notes = models.CharField(max_length=255, blank=True, help_text="The core of the scent- e.g. Rose, Jasmine")
  base_notes = models.CharField(max_length=255, blank=True, help_text="Final lingering notes- e.g. Musk, Amber")
  
  price = models.DecimalField(max_digits=10, decimal_places=2)
  compare_at_price = models.DecimalField(
    max_digits=10, decimal_places=2, null=True, blank=True
  )
  category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
  gender = models.CharField(
    max_length=10, choices=GENDER_CHOICES, null=True, blank=True
  )
  image_url = models.ImageField(upload_to="products/", blank=True, null=True, help_text="Upload an image file")
  image_link = models.URLField(blank=True, help_text="Or paste an image URL from the internet")
  secondary_image_url = models.ImageField(upload_to="products/secondary/", blank=True, null=True)
  secondary_image_link = models.URLField(blank=True)
  
  # 3D Asset Path (Pro feature for animations)
  model_3d_url = models.CharField(max_length=255, blank=True, help_text="Path to GLB/GLTF model")
  
  size_ml = models.IntegerField(default=50)
  in_stock = models.BooleanField(default=True)
  is_new_arrival = models.BooleanField(default=False)
  featured = models.BooleanField(default=False)
  collections = models.ManyToManyField(
    Collection, related_name="products", blank=True
  )
  created_at = models.DateTimeField(auto_now_add=True)
  updated_at = models.DateTimeField(auto_now=True)

  class Meta:
    ordering = ["name"]

  def __str__(self) -> str:
    return self.name


class DealBanner(models.Model):
  """
  Controls the big deals slider on the homepage and sectional banners.
  """
  BANNER_LOCATION_CHOICES = [
    ("hero", "Main Hero Slider"),
    ("after_crazy_deals", "After Crazy Deals"),
    ("after_women", "After Women Section"),
    ("after_men", "After Men Section"),
    ("after_oud", "After Oud Collection"),
    ("after_collections", "After Collections Grid"),
  ]

  title = models.CharField(max_length=200)
  subtitle = models.CharField(max_length=255, blank=True)
  cta_text = models.CharField(max_length=100, default="Shop now")
  cta_url = models.CharField(max_length=255, default="/")
  image_url = models.ImageField(upload_to="banners/", blank=True, null=True, help_text="Upload a banner image file")
  image_link = models.URLField(blank=True, help_text="Or paste a banner image URL from the internet (Desktop 1920x600)")
  image_mobile_url = models.ImageField(upload_to="banners/mobile/", blank=True, null=True)
  image_mobile_link = models.URLField(blank=True, help_text="Mobile Banner URL (Optional, 800x800)")
  location = models.CharField(max_length=50, choices=BANNER_LOCATION_CHOICES, default="hero")
  active = models.BooleanField(default=True)
  sort_order = models.PositiveIntegerField(default=0)

  class Meta:
    ordering = ["sort_order", "id"]

  def __str__(self) -> str:
    return f"[{self.get_location_display()}] {self.title}"


class Order(models.Model):
  STATUS_CHOICES = [
    ("pending", "Pending"),
    ("confirmed", "Confirmed"),
    ("shipped", "Shipped"),
    ("cancelled", "Cancelled"),
  ]

  email = models.EmailField()
  name = models.CharField(max_length=200)
  address = models.CharField(max_length=255)
  city = models.CharField(max_length=100)
  postal_code = models.CharField(max_length=20)
  country = models.CharField(max_length=100)
  status = models.CharField(
    max_length=20, choices=STATUS_CHOICES, default="confirmed"
  )
  total = models.DecimalField(max_digits=10, decimal_places=2)
  created_at = models.DateTimeField(auto_now_add=True)

  class Meta:
    ordering = ["-created_at"]

  def __str__(self) -> str:
    return f"Order {self.id} - {self.email}"


class OrderItem(models.Model):
  order = models.ForeignKey(
    Order, related_name="items", on_delete=models.CASCADE
  )
  product = models.ForeignKey(
    Product, related_name="order_items", on_delete=models.PROTECT
  )
  size_ml = models.IntegerField(default=50)
  quantity = models.PositiveIntegerField(default=1)
  price = models.DecimalField(
    max_digits=10, decimal_places=2, help_text="Unit price at time of order"
  )

  def __str__(self) -> str:
    return f"{self.product.name} x {self.quantity}"


class Favorite(models.Model):
  """
  Optional favorites; ties a user to a product.
  """

  user = models.ForeignKey(
    settings.AUTH_USER_MODEL, related_name="favorites", on_delete=models.CASCADE
  )
  product = models.ForeignKey(
    Product, related_name="favorited_by", on_delete=models.CASCADE
  )
  created_at = models.DateTimeField(auto_now_add=True)

  class Meta:
    unique_together = ("user", "product")

  def __str__(self) -> str:
    return f"{self.user} ♥ {self.product}"


class NewsletterSubscription(models.Model):
  email = models.EmailField(unique=True)
  created_at = models.DateTimeField(auto_now_add=True)

  class Meta:
    ordering = ["-created_at"]

  def __str__(self) -> str:
    return self.email


class SiteSettings(models.Model):
  """Singleton model — only one row should exist. Admin-managed store settings."""
  delivery_charge = models.DecimalField(
    max_digits=8, decimal_places=2, default=150.00,
    help_text="Standard delivery charge in Rs"
  )
  free_delivery_above = models.DecimalField(
    max_digits=8, decimal_places=2, default=2000.00,
    help_text="Cart total above which delivery is free (Rs). Set 0 to always charge."
  )

  class Meta:
    verbose_name = "Site Settings"
    verbose_name_plural = "Site Settings"

  def __str__(self) -> str:
    return f"Site Settings (delivery: Rs {self.delivery_charge}, free above Rs {self.free_delivery_above})"

  @classmethod
  def get(cls):
    obj, _ = cls.objects.get_or_create(pk=1)
    return obj


class Deal(models.Model):
  """A sale/promotion applied to specific products."""
  name = models.CharField(max_length=200, help_text="e.g. 'Eid Sale', 'Weekend Deal'")
  discount_percent = models.PositiveIntegerField(help_text="Discount percentage, e.g. 20 for 20% off")
  products = models.ManyToManyField(
    "Product", related_name="deals", blank=True,
    help_text="Select which products are included in this deal"
  )
  active = models.BooleanField(default=True)
  valid_until = models.DateField(null=True, blank=True, help_text="Leave blank for no expiry")

  class Meta:
    ordering = ["-id"]

  def __str__(self) -> str:
    return f"{self.name} ({self.discount_percent}% off)"


class BundleDiscount(models.Model):
  """Quantity-based cart discount rules, e.g. Buy 2+ get 10% off entire cart."""
  label = models.CharField(max_length=200, help_text="e.g. 'Buy 2, Save 10%'")
  min_items = models.PositiveIntegerField(help_text="Minimum number of items in cart to trigger this discount")
  discount_percent = models.PositiveIntegerField(help_text="Discount applied to cart total, e.g. 10 for 10%")
  active = models.BooleanField(default=True)

  class Meta:
    ordering = ["min_items"]

  def __str__(self) -> str:
    return f"{self.label} (min {self.min_items} items → {self.discount_percent}% off)"

