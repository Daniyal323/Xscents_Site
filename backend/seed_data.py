import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'xscents_backend.settings')
django.setup()

from core.models import Product, Collection, DealBanner

def seed():
    Product.objects.all().delete()
    Collection.objects.all().delete()
    DealBanner.objects.all().delete()

    crazy = Collection.objects.create(name="Crazy Deals", slug="crazy-deals")
    best = Collection.objects.create(name="Best Seller", slug="best-seller")
    oud = Collection.objects.create(name="Oud Collection", slug="oud-collection")
    new_arr = Collection.objects.create(name="New Arrivals", slug="new-arrivals")
    women = Collection.objects.create(name="For Her", slug="women")
    men = Collection.objects.create(name="For Him", slug="men")

    products_data = [
        ("Midnight Oud", "midnight-oud", "A deep, mysterious blend of agarwood and smoked incense.", 245.00, "oriental", "unisex", "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800", "The Essence of Night"),
        ("Silver Birch", "silver-birch", "Crisp white birch and cold spices.", 185.00, "woody", "men", "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800", "Untamed Freshness"),
        ("Velvet Rose", "velvet-rose", "Damascan rose wrapped in smoky oud.", 210.00, "floral", "women", "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800", "Floral Masterpiece"),
        ("Golden Citrus", "golden-citrus", "Sun-drenched Mediterranean orchards.", 165.00, "citrus", "unisex", "https://images.unsplash.com/photo-1557170334-a9632e77c6e4?auto=format&fit=crop&q=80&w=800", "Radiant Energy"),
        ("Imperial Amber", "imperial-amber", "Warm Baltic amber and roasted vanilla.", 220.00, "oriental", "unisex", "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&q=80&w=800", "Golden Glow"),
        ("Arctic Frost", "arctic-frost", "Ozone, sea salt, and frozen peppermint.", 145.00, "fresh", "men", "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800", "Absolute Chill"),
        ("Dewy Bloom", "dewy-bloom", "Morning peonies and white tea.", 155.00, "floral", "women", "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&q=80&w=800", "Soft Petals"),
        ("Smoked Vetiver", "smoked-vetiver", "Earthy roots and burning cedarwood.", 195.00, "woody", "men", "https://images.unsplash.com/photo-1615485290382-441e4d0c9cb5?auto=format&fit=crop&q=80&w=800", "Deep Roots"),
        ("Lavender Silk", "lavender-silk", "Provencal lavender and soft cashmere.", 135.00, "floral", "women", "https://images.unsplash.com/photo-1616984748436-24b071e41101?auto=format&fit=crop&q=80&w=800", "Pure Serenity"),
        ("Black Pepper", "black-pepper", "Spicy peppercorns and dark leather.", 175.00, "oriental", "men", "https://images.unsplash.com/photo-1583445013765-48c2201c800b?auto=format&fit=crop&q=80&w=800", "Bold Character"),
        ("White Neroli", "white-neroli", "Blossoming orange trees and honey.", 160.00, "citrus", "unisex", "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800", "Summer Bliss"),
        ("Royal Santal", "royal-santal", "Creamy sandalwood and cardamon.", 230.00, "woody", "unisex", "https://images.unsplash.com/photo-1544468266-6a8948003cd7?auto=format&fit=crop&q=80&w=800", "Ancient Luxury"),
        ("Desert Rain", "desert-rain", "Sage, petrichor, and warm sand.", 205.00, "fresh", "unisex", "https://images.unsplash.com/photo-1592914610354-fd35984456b2?auto=format&fit=crop&q=80&w=800", "Rare Phenomenon"),
        ("Midnight Jasmine", "midnight-jasmine", "Indole, jasmine, and night-blooming cereus.", 190.00, "floral", "women", "https://images.unsplash.com/photo-1512203530485-25a0d3af5301?auto=format&fit=crop&q=80&w=800", "Night Enchantment"),
        ("Coastal Cedar", "coastal-cedar", "Driftwood, salt air, and juniper.", 140.00, "woody", "men", "https://images.unsplash.com/photo-1512733596533-7b00ccf8ebaf?auto=format&fit=crop&q=80&w=800", "Ocean Breeze"),
        ("Honeyed Tobacco", "honeyed-tobacco", "Dried leaves, raw honey, and clove.", 215.00, "oriental", "unisex", "https://images.unsplash.com/photo-1511993226955-ce046def8134?auto=format&fit=crop&q=80&w=800", "Classic Warmth"),
        ("Frosted Bergamot", "frosted-bergamot", "Zesty bergamot on a bed of iris.", 165.00, "citrus", "unisex", "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800", "Sparkling Light"),
        ("Saffron Gold", "saffron-gold", "Rare saffron, leather, and dark honey.", 250.00, "oriental", "unisex", "https://images.unsplash.com/photo-1503236823955-f210c440f58e?auto=format&fit=crop&q=80&w=800", "Pure Extravagance"),
        ("Ethereal Musk", "ethereal-musk", "Clean musk with a hint of white lily.", 130.00, "floral", "women", "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&q=80&w=800", "Second Skin"),
        ("Wild Fig", "wild-fig", "Green leaves, sap, and ripe fruit.", 150.00, "woody", "unisex", "https://images.unsplash.com/photo-1515233637138-478a99d7f948?auto=format&fit=crop&q=80&w=800", "Nature's Gift"),
    ]

    for name, slug, desc, price, cat, gen, img, tag in products_data:
        p = Product.objects.create(
            name=name, slug=slug, description=desc, price=price,
            category=cat, gender=gen, image_link=img, tagline=tag, in_stock=True
        )
        if cat in ("oriental", "woody"): p.collections.add(oud)
        if price > 200: p.collections.add(best)
        if gen == "women": p.collections.add(women)
        if gen == "men": p.collections.add(men)
        if slug in ("wild-fig", "frosted-bergamot", "midnight-jasmine"): p.collections.add(new_arr)
        if price < 150: p.collections.add(crazy)

    banners_data = [
        ("The Golden Hour", "A symphony of sun-drenched jasmine and warm sandalwood.", "hero", "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&q=80&w=2560", "Discover the Glow", "/shop"),
        ("Midnight in Grasse", "The deep mystery of blooming tuberose and aged patchouli.", "hero", "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=2560", "Explore the Dark", "/shop"),
        ("Coastal Ethereal", "Sea salt, citrus zest, and the breath of the Mediterranean.", "hero", "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&q=80&w=2560", "Taste the Salt", "/shop"),
        ("Legacy Favorites", "Our most cherished masterpieces, reimagined.", "after_crazy_deals", "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1920", "Shop Best Sellers", "/collections/best-seller-perfumes"),
        ("For Her: Ethereal", "Capturing the feminine essence in light and bloom.", "after_women", "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&q=80&w=1920", "View Collection", "/collections/women"),
        ("For Him: Distinguished", "The masculine spirit, refined and untamed.", "after_men", "https://images.unsplash.com/photo-1583445013765-48c2201c800b?auto=format&fit=crop&q=80&w=1920", "View Collection", "/collections/men"),
        ("The Art of Curation", "Join our Maison for exclusive seasonal premieres.", "after_collections", "https://images.unsplash.com/photo-1615485290382-441e4d0c9cb5?auto=format&fit=crop&q=80&w=1920", "Join Maison", "/collections/all"),
    ]

    for title, sub, loc, img, cta, cta_url in banners_data:
        DealBanner.objects.create(title=title, subtitle=sub, location=loc, image_link=img, cta_text=cta, cta_url=cta_url, active=True)

    print("Seed complete: 20 Products, 7 Banners with internet image links.")

if __name__ == "__main__":
    seed()
