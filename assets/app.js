      "use strict";

      /* GA4 events (privacy-conscious: product id/name/category/price only,
         no personal data). Queues safely until gtag.js loads. */
      window.dataLayer = window.dataLayer || [];
      if (!window.gtag) window.gtag = function () { window.dataLayer.push(arguments); };
      function trackEvent(name, p, extra) {
        try {
          var params = { currency: "USD" };
          if (p) {
            params.value = p.price;
            params.items = [{ item_id: (typeof SLUGS !== "undefined" && SLUGS[p.id]) || p.id,
              item_name: p.name, item_category: p.category, price: p.price, quantity: 1 }];
          }
          if (extra) for (var k in extra) params[k] = extra[k];
          window.gtag("event", name, params);
        } catch (e) {}
      }

      /* ---------------- Data (from the OurShop design reference) ---------------- */
      var PRODUCTS = [
        {
          id: "gloves",
          name: "Winter Warm Gloves Touchscreen Fleece Lining",
          img: "https://ae-pic-a1.aliexpress-media.com/kf/A6e952460265549b19897bb7c461fb33ck.jpg_960x960q75.jpg_.avif",
          alt: "Black winter gloves with plush fur cuffs and fleece lining",
          price: 4.39, old: 8.76, off: 50,
          rating: 4.9, reviews: "324", reviewsFull: "324",
          sold: "2,000+ sold",
          link: "https://s.click.aliexpress.com/e/_c3IZkrQv",
          kw: "winter gloves touchscreen fleece",
          category: "winter", featured: true,
          variants: [
            { name: "Black", hex: "#17171c", img: "https://ae-pic-a1.aliexpress-media.com/kf/A6e952460265549b19897bb7c461fb33ck.jpg_960x960q75.jpg_.avif" },
            { name: "Grey", hex: "#8f8f96", img: "https://ae-pic-a1.aliexpress-media.com/kf/A6e952460265549b19897bb7c461fb33ck.jpg_960x960q75.jpg_.avif" }
          ],
          freeShip: true, fast: false, sale: true, stock: true
        },
        {
          id: "hoodie",
          name: "Zipper Hoodies Men's Long Sleeve Hooded Sweatshirt",
          img: "https://ae-pic-a1.aliexpress-media.com/kf/S63465b8fd9104000a3a0b3f36b321440M.jpg_960x960q75.jpg_.avif",
          alt: "Men's grey zipper hoodie hooded sweatshirt — front and back",
          price: 7.99, old: 17.36, off: 54,
          rating: 4.9, reviews: "1,821", reviewsFull: "1,821",
          sold: "10,000+ sold", welcome: "1.09",
          link: "https://s.click.aliexpress.com/e/_c300BipL",
          kw: "hoodies zipper hooded sweatshirt men",
          category: "winter", featured: true,
          variants: [
            { name: "Grey — Front & Back", hex: "#b9b9be", img: "https://ae-pic-a1.aliexpress-media.com/kf/S63465b8fd9104000a3a0b3f36b321440M.jpg_960x960q75.jpg_.avif" },
            { name: "Black — Front & Back", hex: "#232329", img: "https://ae-pic-a1.aliexpress-media.com/kf/S63465b8fd9104000a3a0b3f36b321440M.jpg_960x960q75.jpg_.avif" },
            { name: "White — Front & Back", hex: "#f2f2f0", img: "https://ae-pic-a1.aliexpress-media.com/kf/S63465b8fd9104000a3a0b3f36b321440M.jpg_960x960q75.jpg_.avif" },
            { name: "Grey — Front", hex: "#a8a8ae", img: "https://ae-pic-a1.aliexpress-media.com/kf/S63465b8fd9104000a3a0b3f36b321440M.jpg_960x960q75.jpg_.avif" },
            { name: "White — Front", hex: "#e9e9e6", img: "https://ae-pic-a1.aliexpress-media.com/kf/S63465b8fd9104000a3a0b3f36b321440M.jpg_960x960q75.jpg_.avif" },
            { name: "Black — Front", hex: "#17171c", img: "https://ae-pic-a1.aliexpress-media.com/kf/S63465b8fd9104000a3a0b3f36b321440M.jpg_960x960q75.jpg_.avif" }
          ],
          freeShip: true, fast: false, sale: true, stock: true
        },
        {
          id: "slippers",
          name: "Fashion Women Fluffy Slippers Winter Indoor",
          img: "https://ae-pic-a1.aliexpress-media.com/kf/S5d776477437c40fc93ab1c7114ac449aY.jpg_960x960q75.jpg_.avif",
          alt: "Women's beige fluffy winter indoor slippers with faux fur trim",
          price: 6.39, old: 15.86, off: 60,
          rating: 4.9, reviews: "3,938", reviewsFull: "3,938",
          sold: "10,000+ sold", welcome: "1.09",
          link: "https://s.click.aliexpress.com/e/_c3GK9Twv",
          kw: "slippers fluffy winter indoor women",
          category: "footwear", featured: true,
          variants: [
            { name: "Beige", hex: "#e8dcc4", img: "https://ae-pic-a1.aliexpress-media.com/kf/S5d776477437c40fc93ab1c7114ac449aY.jpg_960x960q75.jpg_.avif" },
            { name: "Black", hex: "#26262b", img: "https://ae-pic-a1.aliexpress-media.com/kf/S5d776477437c40fc93ab1c7114ac449aY.jpg_960x960q75.jpg_.avif" },
            { name: "Gray", hex: "#a9a9b0", img: "https://ae-pic-a1.aliexpress-media.com/kf/S5d776477437c40fc93ab1c7114ac449aY.jpg_960x960q75.jpg_.avif" },
            { name: "Pink", hex: "#eec3cd", img: "https://ae-pic-a1.aliexpress-media.com/kf/S5d776477437c40fc93ab1c7114ac449aY.jpg_960x960q75.jpg_.avif" },
            { name: "Khaki", hex: "#c9bd9d", img: "https://ae-pic-a1.aliexpress-media.com/kf/S5d776477437c40fc93ab1c7114ac449aY.jpg_960x960q75.jpg_.avif" },
            { name: "Coffee", hex: "#7b5a43", img: "https://ae-pic-a1.aliexpress-media.com/kf/S5d776477437c40fc93ab1c7114ac449aY.jpg_960x960q75.jpg_.avif" }
          ],
          freeShip: true, fast: false, sale: true, stock: true
        },
        {
          id: "bomber",
          name: "SLTNX Women's Bomber Jacket Zip Puffed Varsity",
          img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif",
          alt: "Women's white puffed bomber jacket — puffer jacket with front zip",
          price: 21.39, old: 58.77, off: 64,
          rating: 4.9, reviews: "148", reviewsFull: "148",
          sold: "1,000+ sold",
          link: "https://s.click.aliexpress.com/e/_c3jIpHhP",
          kw: "puffer jacket bomber jacket women winter coat",
          category: "winter", featured: true,
          variants: [
            { name: "White", hex: "#f5f5f2", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Beige", hex: "#e3d3b8", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Black", hex: "#1b1b1f", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Blue", hex: "#2b4a8f", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Sky Blue", hex: "#8fc3e8", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Brown", hex: "#7a5230", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Grey", hex: "#9a9aa2", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Black 1", hex: "#26262c", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Army Green", hex: "#556b2f", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Khaki", hex: "#c2b280", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Light Pink", hex: "#f2c4ce", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Taupe", hex: "#b8a89a", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Pink", hex: "#ef7fa8", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Red", hex: "#c1272d", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Yellow", hex: "#f2c230", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Dark Blue 2", hex: "#1f3355", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Dark Blue 1", hex: "#24365e", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Wine", hex: "#722f37", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" },
            { name: "Coffee", hex: "#6f4e37", img: "https://ae-pic-a1.aliexpress-media.com/kf/S1cf641fea9fb47d38d5ca8620b39e42eT.jpg_960x960q75.jpg_.avif" }
          ],
          freeShip: true, fast: false, sale: true, stock: true
        },
        {
          id: "cardigan",
          name: "Solid Color Knitted Women Cardigan Korean Single Breasted Jumper",
          img: "https://ae-pic-a1.aliexpress-media.com/kf/S82601037767f4c16bf4026e986bb4755B.jpg_960x960q75.jpg_.avif",
          alt: "Women's white knitted cardigan jumper with buttons",
          price: 6.33, old: 17.35, off: 64,
          rating: 4.9, reviews: "460", reviewsFull: "460",
          sold: "5,000+ sold",
          note: "Also shown at $8.33 (51% off $17.35) on the retailer's product page.",
          link: "https://s.click.aliexpress.com/e/_c3s7mkN3",
          kw: "cardigan knitted jumper women sweater",
          category: "fashion",
          variants: [
            { name: "White", hex: "#f4f4f2", img: "https://ae-pic-a1.aliexpress-media.com/kf/S82601037767f4c16bf4026e986bb4755B.jpg_960x960q75.jpg_.avif" },
            { name: "Grey", hex: "#b5b5bb", img: "https://ae-pic-a1.aliexpress-media.com/kf/S82601037767f4c16bf4026e986bb4755B.jpg_960x960q75.jpg_.avif" },
            { name: "Oatmeal", hex: "#ddd3bd", img: "https://ae-pic-a1.aliexpress-media.com/kf/S82601037767f4c16bf4026e986bb4755B.jpg_960x960q75.jpg_.avif" },
            { name: "Black", hex: "#1e1e23", img: "https://ae-pic-a1.aliexpress-media.com/kf/S82601037767f4c16bf4026e986bb4755B.jpg_960x960q75.jpg_.avif" },
            { name: "Beige", hex: "#e6dbc6", img: "https://ae-pic-a1.aliexpress-media.com/kf/S82601037767f4c16bf4026e986bb4755B.jpg_960x960q75.jpg_.avif" },
            { name: "Light Green", hex: "#bcd6ae", img: "https://ae-pic-a1.aliexpress-media.com/kf/S82601037767f4c16bf4026e986bb4755B.jpg_960x960q75.jpg_.avif" },
            { name: "Blue", hex: "#7d9cc4", img: "https://ae-pic-a1.aliexpress-media.com/kf/S82601037767f4c16bf4026e986bb4755B.jpg_960x960q75.jpg_.avif" },
            { name: "Khaki", hex: "#c2b280", img: "https://ae-pic-a1.aliexpress-media.com/kf/S82601037767f4c16bf4026e986bb4755B.jpg_960x960q75.jpg_.avif" },
            { name: "Dark Green", hex: "#2e4a38", img: "https://ae-pic-a1.aliexpress-media.com/kf/S82601037767f4c16bf4026e986bb4755B.jpg_960x960q75.jpg_.avif" }
          ],
          freeShip: true, fast: false, sale: true, stock: true
        },
        {
          id: "socks",
          name: "4 Pairs Merino Wool Thermal Socks",
          img: "https://ae01.alicdn.com/kf/S77cb5b5f1b6b4ba2bddaba333cd5d1c6r.jpg",
          alt: "4 pairs merino wool thermal winter socks in dark gray, black, khaki and light gray",
          price: 10.61, old: 10.61, off: 0,
          rating: 4.8, reviews: "537", reviewsFull: "537",
          sold: "3,000+ sold",
          link: "https://s.click.aliexpress.com/e/_c4VQ9Dtf",
          kw: "merino wool thermal socks winter warm",
          category: "accessories",
          variants: [
            { name: "Dark Gray", hex: "#4a4a4f", img: "https://ae01.alicdn.com/kf/S77cb5b5f1b6b4ba2bddaba333cd5d1c6r.jpg" },
            { name: "Multi", hex: "#8a7a5c", img: "https://ae01.alicdn.com/kf/Sd1ce6a75fa0340c4b3d4bf55c57b6d1bv.jpg" },
            { name: "Black", hex: "#1d1d21", img: "https://ae01.alicdn.com/kf/S06af0fd2c3f54620862f649d288fe95dZ.jpg" },
            { name: "2 Dark Gray + 2 Black", hex: "#3a3a3f", img: "https://ae01.alicdn.com/kf/Sd3f0c746d2c147279d419ee65841ed71T.jpg" },
            { name: "2 Khaki + 2 Black", hex: "#6b5d43", img: "https://ae01.alicdn.com/kf/S28a3a53c3be44229802998d0888dd19eI.jpg" },
            { name: "2 Light Gray + 2 Black", hex: "#9a9aa1", img: "https://ae01.alicdn.com/kf/S26d6ec780d044bc9a6b28d08747cbed4i.jpg" },
            { name: "Khaki", hex: "#a08c5a", img: "https://ae01.alicdn.com/kf/S5090d72fa7244404a6a4011af51b9913Q.jpg" },
            { name: "2 Dark Gray + 2 Light Gray", hex: "#6e6e73", img: "https://ae01.alicdn.com/kf/S570f3807ad10422594e9fef817a92023b.jpg" },
            { name: "Light Gray", hex: "#ced0d3", img: "https://ae01.alicdn.com/kf/S4e34d35af2d948d08d5f170cf17e43fbi.jpg" }
          ],
          gallery: [
            { src: "https://ae01.alicdn.com/kf/S77cb5b5f1b6b4ba2bddaba333cd5d1c6r.jpg", label: "Dark Gray" },
            { src: "https://ae01.alicdn.com/kf/Sd1ce6a75fa0340c4b3d4bf55c57b6d1bv.jpg", label: "Multi" },
            { src: "https://ae01.alicdn.com/kf/S06af0fd2c3f54620862f649d288fe95dZ.jpg", label: "Black" },
            { src: "https://ae01.alicdn.com/kf/Sd3f0c746d2c147279d419ee65841ed71T.jpg", label: "2 Dark Gray + 2 Black" },
            { src: "https://ae01.alicdn.com/kf/S28a3a53c3be44229802998d0888dd19eI.jpg", label: "2 Khaki + 2 Black" },
            { src: "https://ae01.alicdn.com/kf/S26d6ec780d044bc9a6b28d08747cbed4i.jpg", label: "2 Light Gray + 2 Black" },
            { src: "https://ae01.alicdn.com/kf/S5090d72fa7244404a6a4011af51b9913Q.jpg", label: "Khaki" },
            { src: "https://ae01.alicdn.com/kf/S570f3807ad10422594e9fef817a92023b.jpg", label: "2 Dark Gray + 2 Light Gray" },
            { src: "https://ae01.alicdn.com/kf/S4e34d35af2d948d08d5f170cf17e43fbi.jpg", label: "Light Gray" }
          ],
          freeShip: true, fast: false, sale: true, stock: true
        },
        {
          id: "beanie",
          name: "Men Winter Knitted Hat Plush Warmth Peaked Cap with Earmuff",
          img: "https://ae-pic-a1.aliexpress-media.com/kf/Sb722d82ac1a74b019702952e475b7d52O.jpg_960x960q75.jpg_.avif",
          alt: "Men's grey knitted winter beanie hat with earmuff flaps",
          price: 3.49, old: 7.27, off: 51,
          rating: 4.9, reviews: "1,853", reviewsFull: "1,853",
          sold: "10,000+ sold",
          link: "https://s.click.aliexpress.com/e/_c3Mo9rpJ",
          kw: "beanie winter knitted hat earmuff men",
          category: "winter",
          variants: [
            { name: "Gray", hex: "#9a9aa1", img: "https://ae-pic-a1.aliexpress-media.com/kf/Sb722d82ac1a74b019702952e475b7d52O.jpg_960x960q75.jpg_.avif" },
            { name: "Dark Blue", hex: "#27324e", img: "https://ae-pic-a1.aliexpress-media.com/kf/Sb722d82ac1a74b019702952e475b7d52O.jpg_960x960q75.jpg_.avif" },
            { name: "Black", hex: "#1d1d21", img: "https://ae-pic-a1.aliexpress-media.com/kf/Sb722d82ac1a74b019702952e475b7d52O.jpg_960x960q75.jpg_.avif" }
          ],
          freeShip: true, fast: false, sale: true, stock: true
        },
        {
          id: "sneakers",
          name: "Men Casual Sport Shoes Breathable Lightweight Sneakers",
          img: "https://ae-pic-a1.aliexpress-media.com/kf/S55fe5794bb084af2987747b4fd53e78cD.jpg_960x960q75.jpg_.avif",
          alt: "Men's breathable lightweight casual sport sneakers",
          price: 7.89, old: 33.10, off: 76,
          rating: 4.9, reviews: "2,539", reviewsFull: "2,539",
          sold: "10,000+ sold",
          link: "https://s.click.aliexpress.com/e/_c4XCEF7b",
          kw: "sneakers men sport shoes breathable lightweight",
          category: "footwear",
          variants: [
            { name: "Mianhuatang", hex: "#cfc4b4", img: "https://ae-pic-a1.aliexpress-media.com/kf/S55fe5794bb084af2987747b4fd53e78cD.jpg_960x960q75.jpg_.avif" },
            { name: "White", hex: "#f4f4f2", img: "https://ae-pic-a1.aliexpress-media.com/kf/S55fe5794bb084af2987747b4fd53e78cD.jpg_960x960q75.jpg_.avif" },
            { name: "White Green", hex: "#dfe9dc", img: "https://ae-pic-a1.aliexpress-media.com/kf/S55fe5794bb084af2987747b4fd53e78cD.jpg_960x960q75.jpg_.avif" },
            { name: "Pink", hex: "#f0c4cf", img: "https://ae-pic-a1.aliexpress-media.com/kf/S55fe5794bb084af2987747b4fd53e78cD.jpg_960x960q75.jpg_.avif" },
            { name: "White Purple", hex: "#e6ddf2", img: "https://ae-pic-a1.aliexpress-media.com/kf/S55fe5794bb084af2987747b4fd53e78cD.jpg_960x960q75.jpg_.avif" },
            { name: "Red", hex: "#c23b3b", img: "https://ae-pic-a1.aliexpress-media.com/kf/S55fe5794bb084af2987747b4fd53e78cD.jpg_960x960q75.jpg_.avif" },
            { name: "Black White", hex: "#3a3a40", img: "https://ae-pic-a1.aliexpress-media.com/kf/S55fe5794bb084af2987747b4fd53e78cD.jpg_960x960q75.jpg_.avif" },
            { name: "White Orange Blue", hex: "#e8e4da", img: "https://ae-pic-a1.aliexpress-media.com/kf/S55fe5794bb084af2987747b4fd53e78cD.jpg_960x960q75.jpg_.avif" },
            { name: "All Black", hex: "#17171b", img: "https://ae-pic-a1.aliexpress-media.com/kf/S55fe5794bb084af2987747b4fd53e78cD.jpg_960x960q75.jpg_.avif" },
            { name: "Baiyue", hex: "#eef0ea", img: "https://ae-pic-a1.aliexpress-media.com/kf/S55fe5794bb084af2987747b4fd53e78cD.jpg_960x960q75.jpg_.avif" }
          ],
          freeShip: true, fast: false, sale: true, stock: true
        },
        {
          id: "pajamas",
          name: "Women's Autumn Winter Thermal Pajamas Sets Coral Velvet Loungewear",
          img: "https://ae-pic-a1.aliexpress-media.com/kf/S2d2b33e864b9465c96a094a9c3add5d3v.png_960x960.png_.avif",
          alt: "Women's coral velvet thermal pajama set — winter sleepwear loungewear, Style 4",
          price: 11.79, old: 24.56, off: 51,
          rating: 4.9, reviews: "1,211", reviewsFull: "1,211",
          sold: "5,000+ sold",
          link: "https://s.click.aliexpress.com/e/_c4e4TYe9",
          kw: "sleepwear thermal pajamas loungewear women winter",
          category: "home",
          variants: [
            { name: "Style 4", hex: "#d9b8a6", img: "https://ae-pic-a1.aliexpress-media.com/kf/S2d2b33e864b9465c96a094a9c3add5d3v.png_960x960.png_.avif" },
            { name: "Style 1", hex: "#e8cfc0", img: "https://ae-pic-a1.aliexpress-media.com/kf/S2d2b33e864b9465c96a094a9c3add5d3v.png_960x960.png_.avif" },
            { name: "Style 2", hex: "#cfd8e4", img: "https://ae-pic-a1.aliexpress-media.com/kf/S2d2b33e864b9465c96a094a9c3add5d3v.png_960x960.png_.avif" },
            { name: "Style 3", hex: "#e4cfd8", img: "https://ae-pic-a1.aliexpress-media.com/kf/S2d2b33e864b9465c96a094a9c3add5d3v.png_960x960.png_.avif" },
            { name: "Style 5", hex: "#cfe0d2", img: "https://ae-pic-a1.aliexpress-media.com/kf/S2d2b33e864b9465c96a094a9c3add5d3v.png_960x960.png_.avif" },
            { name: "Style 6", hex: "#ddd6c8", img: "https://ae-pic-a1.aliexpress-media.com/kf/S2d2b33e864b9465c96a094a9c3add5d3v.png_960x960.png_.avif" }
          ],
          freeShip: true, fast: false, sale: true, stock: true
        },
        {
          id: "polo",
          name: "Men's Business Casual Short Sleeved POLO Shirt",
          img: "https://ae-pic-a1.aliexpress-media.com/kf/Sea8499b05b574c3eaf1a14729150683aN.jpg_960x960q75.jpg_.avif",
          alt: "Men's khaki short sleeved polo shirt — business casual",
          price: 4.42, old: 16.33, off: 73,
          rating: 4.9, reviews: "3,399", reviewsFull: "3,399",
          sold: "10,000+ sold", welcome: "1.16",
          link: "https://s.click.aliexpress.com/e/_c2QWgNfj",
          kw: "polo shirt men business casual short sleeve",
          category: "fashion",
          variants: [
            { name: "Khaki", hex: "#c2b280", img: "https://ae-pic-a1.aliexpress-media.com/kf/Sea8499b05b574c3eaf1a14729150683aN.jpg_960x960q75.jpg_.avif" },
            { name: "Black", hex: "#1d1d21", img: "https://ae-pic-a1.aliexpress-media.com/kf/Sea8499b05b574c3eaf1a14729150683aN.jpg_960x960q75.jpg_.avif" },
            { name: "Blue", hex: "#33549c", img: "https://ae-pic-a1.aliexpress-media.com/kf/Sea8499b05b574c3eaf1a14729150683aN.jpg_960x960q75.jpg_.avif" },
            { name: "Gray", hex: "#a7a9ac", img: "https://ae-pic-a1.aliexpress-media.com/kf/Sea8499b05b574c3eaf1a14729150683aN.jpg_960x960q75.jpg_.avif" },
            { name: "Green", hex: "#3f7a4e", img: "https://ae-pic-a1.aliexpress-media.com/kf/Sea8499b05b574c3eaf1a14729150683aN.jpg_960x960q75.jpg_.avif" },
            { name: "White", hex: "#f4f4f2", img: "https://ae-pic-a1.aliexpress-media.com/kf/Sea8499b05b574c3eaf1a14729150683aN.jpg_960x960q75.jpg_.avif" }
          ],
          freeShip: true, fast: false, sale: true, stock: true
        }
      ];
      var WINTER_IDS = ["gloves", "hoodie", "slippers", "bomber", "cardigan", "socks", "beanie", "sneakers", "pajamas", "polo"];
      /* The catalogue above is the built-in fallback: the store always renders
         from it first, and only swaps to live backend data when Supabase
         returns products (see the Supabase section below). */
      var BUILTIN_PRODUCTS = PRODUCTS;

      var COLOR_NAMES = {};
      var FILTER_COLORS = [];
      function rebuildColorIndex() {
        COLOR_NAMES = {};
        PRODUCTS.forEach(function (p) { p.variants.forEach(function (v) { COLOR_NAMES[v.hex] = v.name; }); });
        FILTER_COLORS = Object.keys(COLOR_NAMES);
      }
      rebuildColorIndex();

      /* ---------------- Supabase backend ----------------
         Products added or edited in the OurShop management panel are fetched from
         Supabase on load. If the fetch fails or returns nothing, the built-in
         catalogue above stays on screen — the store never breaks or empties. */
      var PRODUCT_DESCS = {"cable-knit-sweater": "A women's cable knit sweater with classic textured stitching, a cosy staple for winter wardrobes. Available in apricot, dark green, khaki and red.", "christmas-sweater": "A women's Christmas sweater for festive parties, family photos and holiday gatherings. Six colours are listed, including green, royal blue, orange and black.", "earmuffs": "Women's winter earmuffs that keep ears warm on cold, windy days without flattening your hair like a hat can. Available in coffee, black, cream and pink.", "faux-fur-coat": "A women's long faux fur coat for a warm, statement outer layer in winter. Listed in a rice white colourway.", "fleece-leggings": "Women's fleece-lined leggings made for warmth in cold weather, worn on their own or as a base layer under dresses and skirts. Seven colours are listed, including black, navy, wine and grey.", "fluffy-slippers": "Women's fluffy indoor slippers for keeping feet warm at home through winter. The soft, cosy style comes in six colours including beige, black, grey, pink, khaki and coffee.", "gold-earrings-set": "A women's gold-tone earrings set for finishing everyday and occasion outfits. Six styles are listed; check the retailer's page for the exact pieces included in each style.", "heated-gloves": "Heated winter gloves made for very cold days when regular gloves are not enough. Two styles are listed; check the retailer's page for heating details and battery information before ordering.", "knit-hat": "A women's winter knit hat for cold-weather outfits, from casual walks to winter travel. Nine colours are available, including navy, black, grey, khaki and red.", "knitted-balaclava": "A women's knitted balaclava that covers the head and neck for serious cold and wind protection. Eleven colours are available, including coffee, black, dark grey, red and white.", "knitted-cardigan": "A women's solid-colour knitted cardigan in a Korean single-breasted jumper style, easy to layer over dresses and tops. Nine colours are listed, including white, oatmeal, black, beige and dark green.", "lace-corset-dress": "A women's lace corset dress with a fitted, occasion-ready silhouette for parties and evenings out. Five options are listed, including white, yellow, blue, floral and black.", "leg-warmers": "Women's winter leg warmers worn over leggings, tights or boots for extra warmth and a layered look. Eight styles are listed to choose from.", "neck-warmer": "A winter fleece neck warmer that covers the neck and lower face area against cold wind. Twelve colours are available, from black and navy blue to hot pink and royal blue.", "new-year-eve-dress": "A women's New Year Eve dress made for countdown parties and celebration nights. Seven colours are available, including black, red, gold, silver and champagne.", "pointed-toe-boots": "Women's pointed-toe knee-high boots that dress up winter outfits, from midi skirts to skinny jeans. Available in brown and black.", "polo-shirt": "A men's short-sleeved polo shirt in a business-casual style that works for office days and smart-casual outings. Six colours are available, including khaki, black, blue, grey, green and white.", "puffer-jacket": "A women's zip-up puffed bomber jacket in a varsity style, made as a warm outer layer for cold weather. It has one of the widest colour ranges in the store, with 19 options from white and beige to wine and army green.", "satin-midi-skirt": "A women's satin midi skirt with a smooth, flowing drape that works for both day and evening looks. Five colours are listed, including khaki, white, purple, beige and green.", "sneakers": "Men's casual sport sneakers with a breathable, lightweight build for daily wear and walking. Ten colourways are listed, from classic white and black to brighter pink and cotton-candy options.", "sweater-dress": "A women's winter sweater dress that pairs knit warmth with a one-piece outfit for colder days. Available in beige and black.", "thermal-leggings": "Women's thermal leggings made as a warm base layer for winter outfits, worn under dresses, skirts or trousers. Seven colours are listed, including black, dark grey, navy blue and coffee.", "thermal-pajamas": "A women's autumn and winter thermal pajama set in coral velvet loungewear fabric, made for warm, comfortable nights and relaxed days at home. Six styles are listed to choose from.", "thermal-socks": "A 4-pair pack of merino wool thermal crew socks made for cold winter days. The thick, warm knit comes in nine colour combinations, so you can match pairs to boots, trainers or everyday outfits.", "thermal-underwear": "A women's thermal underwear set made as a warm base layer under winter clothing. Five colours are listed: black, brown, grey, pink and purple.", "turtleneck-sweater": "A women's turtleneck sweater with a high neck for extra warmth, easy to style with jeans, skirts and trousers. Seven colours are listed, including dark brown, black, oatmeal and white.", "velvet-midi-dress": "A women's velvet midi dress for parties and evening occasions, with the rich look velvet gives under evening light. Available in burgundy, black and green.", "winter-beanie": "A men's winter knitted hat with plush warmth, a peaked cap front and earmuff coverage for cold, windy days. Available in grey, dark blue and black.", "winter-boots": "Women's waterproof winter boots made for wet, cold days and everyday winter wear. Nine colours are available, including yellow, red, blue, black and brown.", "winter-gloves": "Winter warm gloves with a fleece lining and touchscreen-friendly fingertips, so you can use your phone without taking them off. Available in black and grey.", "winter-scarf": "A women's winter scarf for adding warmth and colour to coats and knitwear in cold weather. Available in pink, khaki and black.", "zipper-hoodie": "A men's long-sleeve hooded sweatshirt with a front zipper, easy to layer over tees in cooler weather. Available in three everyday colours: black, grey and white."};
      var SUPABASE_URL = "https://xgnrzmqobixmcdvlevzx.supabase.co";
      var SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhnbnJ6bXFvYml4bWNkdmxldnp4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NzkxNTcsImV4cCI6MjExMjE1NTE1N30.LXRyTLurePRoVq30NXufa2uOrk93j8ChEUJk-_GaaKA";

      function countOf(v) {
        if (v === null || v === undefined) return 0;
        var n = parseInt(String(v).replace(/[^0-9]/g, ""), 10);
        return isNaN(n) ? 0 : n;
      }
      function fmtCount(n) { return Number(n).toLocaleString("en-US"); }
      function soldText(n) {
        n = countOf(n);
        if (!n) return "";
        if (n >= 1000) return fmtCount(Math.floor(n / 1000) * 1000) + "+ sold";
        return fmtCount(n) + " sold";
      }
      /* Backend categories use their own slugs ("winter-fashion", "home-living");
         map them onto the store's category keys, by slug first, then by name. */
      var BACKEND_CAT_ALIAS = { "winter-fashion": "winter", "home-living": "home" };
      function mapBackendCategory(cat) {
        if (!cat) return "fashion";
        var slug = String(cat.slug || "").toLowerCase();
        if (CAT_LABEL[slug]) return slug;
        if (BACKEND_CAT_ALIAS[slug]) return BACKEND_CAT_ALIAS[slug];
        var nm = String(cat.name || "").toLowerCase();
        for (var k in CAT_LABEL) if (CAT_LABEL[k].toLowerCase() === nm) return k;
        if (slug.indexOf("winter") !== -1) return "winter";
        if (slug.indexOf("home") !== -1) return "home";
        if (slug.indexOf("shoe") !== -1 || slug.indexOf("foot") !== -1) return "footwear";
        if (slug.indexOf("accessor") !== -1) return "accessories";
        if (slug.indexOf("electron") !== -1) return "electronics";
        if (slug.indexOf("beaut") !== -1) return "beauty";
        if (slug.indexOf("sport") !== -1) return "sports";
        return "fashion";
      }
      /* Backend colours carry a name and a photo, no swatch hex — derive one
         from the built-in colour names first, then a small name table. */
      var NAME_HEX = {
        black: "#1d1d21", white: "#f4f4f2", grey: "#9a9aa1", gray: "#9a9aa1",
        red: "#c1272d", blue: "#33549c", navy: "#26304f", green: "#3f7a4e",
        pink: "#eec3cd", beige: "#e3d3b8", khaki: "#c2b280", brown: "#7a5230",
        coffee: "#6f4e37", yellow: "#f2c230", purple: "#7c5cbf", orange: "#e07b2a",
        silver: "#c9ccd1", gold: "#c9a227", wine: "#722f37", taupe: "#b8a89a",
        oatmeal: "#ddd3bd", charcoal: "#585b61", cream: "#f1ead9"
      };
      var HEX_SHADES = ["#3a3a40", "#6b6b72", "#a8a8ae", "#d8d8d4", "#54443a", "#8d84a8"];
      function hexForColour(name, used) {
        var nm = String(name || "").trim().toLowerCase();
        var hex = null;
        for (var h in COLOR_NAMES) if (String(COLOR_NAMES[h]).toLowerCase() === nm) { hex = h; break; }
        if (!hex && NAME_HEX[nm]) hex = NAME_HEX[nm];
        if (!hex) for (var k in NAME_HEX) if (nm.indexOf(k) !== -1) { hex = NAME_HEX[k]; break; }
        if (!hex) hex = "#8d84a8";
        if (used) {
          var i = 0;
          while (used[hex] && i < HEX_SHADES.length) { hex = HEX_SHADES[i]; i++; }
          used[hex] = true;
        }
        return hex;
      }
      function bySlugValue(slug) {
        for (var i = 0; i < BUILTIN_PRODUCTS.length; i++) {
          if (SLUGS[BUILTIN_PRODUCTS[i].id] === slug) return BUILTIN_PRODUCTS[i];
        }
        return null;
      }
      function fromBackend(row) {
        var slug = String(row.slug || "").trim() || ("product-" + row.id);
        /* A backend product whose slug matches a built-in product reuses the
           built-in id (deep links, wishlist and cart keep working). All photos
           are remote URLs — the built-in catalogue carries the same AliExpress
           photo URLs the backend stores, so nothing is bundled in this file. */
        var builtin = bySlugValue(slug);
        if (!builtin) for (var i = 0; i < BUILTIN_PRODUCTS.length; i++) if (BUILTIN_PRODUCTS[i].id === slug) builtin = BUILTIN_PRODUCTS[i];
        var pid = builtin ? builtin.id : slug;
        if (!builtin) SLUGS[pid] = slug;
        var price = parseFloat(row.price) || 0;
        var was = parseFloat(row.was_price) || 0;
        var off = was > price ? Math.round((1 - price / was) * 100) : 0;
        var usedHex = {};
        var colours = (row.product_colours || []).slice().sort(function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0); });
        var variants = colours.map(function (c) {
          return { name: c.colour_name || "Standard", hex: hexForColour(c.colour_name, usedHex), img: c.image_url || row.main_image_url || "", price: parseFloat(c.price) || null };
        });
        if (!variants.length) variants = [{ name: "Standard", hex: hexForColour("", usedHex), img: row.main_image_url || "" }];
        var photos = (row.product_photos || []).slice().sort(function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0); });
        var gallery = photos.filter(function (g) { return g.image_url; }).map(function (g) {
          return { src: g.image_url, label: g.label || row.name };
        });
        var reviews = countOf(row.reviews);
        return {
          id: pid, backend: true, builtin: builtin || null,
          name: row.name,
          img: row.main_image_url || variants[0].img || (gallery[0] && gallery[0].src) || "",
          alt: row.name,
          price: price, old: was > price ? was : price, off: off,
          rating: parseFloat(row.rating) || 0,
          reviews: fmtCount(reviews), reviewsFull: fmtCount(reviews),
          sold: soldText(row.sold_count),
          link: row.affiliate_url || "",
          kw: (row.name + " " + ((row.categories && row.categories.name) || "")).toLowerCase(),
          category: mapBackendCategory(row.categories),
          featured: !!row.is_featured, desc: row.description || "", added: (row.created_at || "").slice(0, 10),
          variants: variants, gallery: gallery,
          freeShip: true, fast: false, sale: off > 0, stock: true
        };
      }
      /* If a backend photo fails to load and the product matches a built-in
         one, swap in the built-in photo URL (matched by colour name). */
      function productFallback(p, src) {
        if (!p || !p.builtin) return null;
        var b = p.builtin;
        if (!src || src === p.img) return b.img;
        for (var i = 0; i < p.variants.length; i++) {
          if (p.variants[i].img === src) {
            for (var j = 0; j < b.variants.length; j++) {
              if (b.variants[j].img && b.variants[j].name.toLowerCase() === p.variants[i].name.toLowerCase()) return b.variants[j].img;
            }
            return b.img;
          }
        }
        return b.img;
      }
      function wireFallbacks(root) {
        if (!root || !root.querySelectorAll) return;
        Array.prototype.forEach.call(root.querySelectorAll("img[data-pid]"), function (img) {
          if (img._fbWired) return;
          img._fbWired = true;
          var apply = function () {
            var p = byId(img.getAttribute("data-pid"));
            var fb = noAvif(productFallback(p, img.getAttribute("src")));
            if (fb && img.getAttribute("src") !== fb) { img._fmtTried = false; img.src = fb; }
          };
          img.addEventListener("error", apply);
          if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) apply();
        });
      }
      function loadBackendProducts() {
        if (!window.fetch) return;
        var url = SUPABASE_URL + "/rest/v1/products?select=id,name,slug,price,was_price,rating,reviews,sold_count,affiliate_url,main_image_url,description,is_featured,created_at,categories(name,slug),product_colours(colour_name,image_url,sort_order,price),product_photos(image_url,label,sort_order)&is_active=eq.true&order=created_at.asc";
        var ctrl = window.AbortController ? new AbortController() : null;
        var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 9000) : null;
        fetch(url, {
          headers: { "apikey": SUPABASE_ANON_KEY, "Authorization": "Bearer " + SUPABASE_ANON_KEY },
          signal: ctrl ? ctrl.signal : undefined
        }).then(function (r) {
          if (!r.ok) throw new Error("Supabase " + r.status);
          return r.json();
        }).then(function (rows) {
          if (timer) clearTimeout(timer);
          if (!rows || !rows.length) return; /* empty backend: built-ins stay */
          var mapped = [];
          rows.forEach(function (row) { if (row && row.name) mapped.push(fromBackend(row)); });
          if (!mapped.length) return;
          PRODUCTS = mapped;
          rebuildColorIndex();
          renderChips();
          renderCatGrid();
          renderFilterColors();
          renderProducts();
          renderCatProducts();
          renderDeals();
          renderWishlist();
            updateBadges();
          if (state.view === "detail") {
            if (byId(state.detailId)) openDetail(state.detailId);
            else showView("home");
          }
          startBannerRotation();
          routeFromHash();
        }).catch(function () { if (timer) clearTimeout(timer); /* fetch failed: built-ins stay */ });
      }

      var ICONS = {
        grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
        headphones: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M3 14h3a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2z"/><path d="M21 14h-3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1a2 2 0 0 0 2-2z"/></svg>',
        shirt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>',
        home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>',
        ball: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 7l3.5 2.5-1.3 4.1h-4.4L8.5 9.5z"/><path d="M12 2v5M19 6l-3.5 3.5M21.5 14l-5.3-.4M16 21l-2.2-4.4M8 21l2.2-4.4M2.5 14l5.3-.4M5 6l3.5 3.5"/></svg>',
        snowflake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20"/><path d="M12 2v20"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>',
        shoe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15.5V18a1.5 1.5 0 0 0 1.5 1.5h16A1.5 1.5 0 0 0 22 18v-1.2c0-.9-.6-1.7-1.4-2-2.9-1.1-5.6-2.8-7.4-5.2C11.7 7.6 10.5 5.7 10 4H6.8A1.8 1.8 0 0 0 5 5.8v6.7c-1.2.7-2 1.8-2 3Z"/><path d="m7.2 8.2 2.3 1.1M7.7 11l2.3 1.1"/></svg>',
        glasses: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2"/><path d="M21.5 13 19 7c-.7-1.3-1.4-2-3-2"/></svg>',
        sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.8L18.7 9.7l-4.8 1.9L12 16.4l-1.9-4.8L5.3 9.7l4.8-1.9z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/></svg>',
        heartPulse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>',
        gamepad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12h4M8 10v4"/><circle cx="15.5" cy="13.5" r="0.6" fill="currentColor"/><circle cx="18" cy="10.5" r="0.6" fill="currentColor"/><path d="M17.32 5H6.68a4.68 4.68 0 0 0-4.6 5.6L3.6 19a2.4 2.4 0 0 0 4.1 1.3L9.5 18h5l1.8 2.3A2.4 2.4 0 0 0 20.4 19l1.52-8.4A4.68 4.68 0 0 0 17.32 5z"/></svg>',
        wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
        more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="5" r="2.2"/><circle cx="12" cy="5" r="2.2"/><circle cx="19" cy="5" r="2.2"/><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/><circle cx="5" cy="19" r="2.2"/><circle cx="12" cy="19" r="2.2"/><circle cx="19" cy="19" r="2.2"/></svg>',
        heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
        cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>',
        trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
        star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>'
      };

      var CHIP_CATS = [
        { key: "all", label: "All Products", icon: "grid", color: "#16a34a" },
        { key: "winter", label: "Winter Fashion", icon: "snowflake", color: "#0ea5e9" },
        { key: "fashion", label: "Fashion", icon: "shirt", color: "#0b9e4a" },
        { key: "footwear", label: "Footwear", icon: "shoe", color: "#22c55e" },
        { key: "accessories", label: "Accessories", icon: "glasses", color: "#065f2a" },
        { key: "electronics", label: "Electronics", icon: "headphones", color: "#15803d" },
        { key: "home", label: "Home Living", icon: "home", color: "#4ade80" },
        { key: "sports", label: "Sports", icon: "ball", color: "#16a34a" },
        { key: "beauty", label: "Beauty", icon: "sparkles", color: "#ec4899" }
      ];
      var ALL_CATS = CHIP_CATS.slice(1);
      var CAT_LABEL = {};
      ALL_CATS.forEach(function (c) { CAT_LABEL[c.key] = c.label; });

      /* ---------------- State ---------------- */
      var cart = {};            // id -> qty (this visit only)
      var cartSelected = null;  // id chosen for affiliate checkout
      var wishlist = [];
      try {
        var saved = localStorage.getItem("ourshop-wishlist");
        if (saved) wishlist = JSON.parse(saved) || [];
      } catch (e) { wishlist = []; }
      var state = {
        view: "home",
        category: "all",
        query: "",
        filters: { minPrice: 0, maxPrice: 0, color: null, rating: 0, ship: false, fast: false, sale: false },
        filtersActive: false,
        detailId: "bomber",
        detailQty: 1,
        detailColor: "#1b1b1f",
        prevView: "home",
        shown: 24,
        browseKey: ""
      };

      function $(id) { return document.getElementById(id); }
      var CURRENCY = (function () {
        var loc = (navigator.language || "en-US").toLowerCase();
        var tz = "";
        try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
        var MAP = [
          ["en-gb", "London", "£", 0.79], ["en-ca", "Toronto", "C$", 1.36],
          ["ur", "Karachi", "Rs ", 280], ["hi", "Kolkata", "₹", 84],
          ["bn", "Dhaka", "৳", 110], ["ar-ae", "Dubai", "AED ", 3.67],
          ["ar-sa", "Riyadh", "SAR ", 3.75], ["en-au", "Sydney", "A$", 1.52],
          ["de", "Berlin", "€", 0.92], ["fr", "Paris", "€", 0.92],
          ["es", "Madrid", "€", 0.92], ["it", "Rome", "€", 0.92],
          ["nl", "Amsterdam", "€", 0.92], ["pt", "Lisbon", "€", 0.92]
        ];
        for (var i = 0; i < MAP.length; i++) {
          if (loc.indexOf(MAP[i][0]) === 0 || tz.indexOf(MAP[i][1]) !== -1)
            return { sym: MAP[i][2], rate: MAP[i][3] };
        }
        return { sym: "$", rate: 1 };
      })();
      function money(n) { return CURRENCY.sym + (n * CURRENCY.rate).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
      function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
      function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

      var toastTimer = null;
      function toast(msg) {
        var t = $("toast");
        t.textContent = msg;
        t.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2400);
      }

      /* ---------------- Views ---------------- */
      function showView(name) {
        state.view = name;
        var sf = $("searchForm");
        /* Desktop: search bar always visible (old setup). Mobile: icon toggles it. */
        if (sf) sf.style.display = (name === "detail" && !window.matchMedia("(min-width: 900px)").matches) ? "none" : "";
        ["home", "categories", "deals", "detail", "wishlist", "legal"].forEach(function (v) {
          $("view-" + v).classList.toggle("active", v === name);
        });
        ["home", "categories", "deals", "wishlist"].forEach(function (v) {
          var b = $("nav-" + v);
          if (b) b.classList.toggle("on", v === name || (name === "detail" && v === "home"));
        });
        Array.prototype.forEach.call(document.querySelectorAll("[data-dnav]"), function (b) {
          var k = b.getAttribute("data-dnav");
          b.classList.toggle("on", k === name || (name === "detail" && k === "home"));
        });
        var sbar = $("stickyBuyBar"); if (sbar) sbar.classList.toggle("show", name === "detail");
        document.body.classList.toggle("detail-open", name === "detail");
        if (name !== "detail" && ((location.hash || "").indexOf("#product-") === 0 || /^\/product\//.test(location.pathname))) {
          try { history.replaceState(null, "", "/"); } catch (e) {}
          updatePageMeta(null);
        }
        window.scrollTo({ top: 0 });
      }


      /* Product views / Buy Now clicks -> Supabase product_events.
         Powers the honest Trending row + admin panel analytics.
         No personal data: only product slug + event type. */
      function logProductEvent(p, type) {
        try {
          if (!p || !window.fetch) return;
          var slug = SLUGS[p.id] || p.id;
          fetch(SUPABASE_URL + "/rest/v1/product_events", {
            method: "POST", keepalive: true,
            headers: { "apikey": SUPABASE_ANON_KEY, "Authorization": "Bearer " + SUPABASE_ANON_KEY, "Content-Type": "application/json", "Prefer": "return=minimal" },
            body: JSON.stringify({ product_slug: slug, event_type: type })
          }).catch(function () {});
        } catch (e) {}
      }
      var TREND_SCORES = {}; /* slug -> weighted score (buy_click=3, view=1), last 30 days */
      function loadTrendScores() {
        if (!window.fetch) return;
        var since = new Date(Date.now() - 30 * 864e5).toISOString();
        fetch(SUPABASE_URL + "/rest/v1/product_events?select=product_slug,event_type&created_at=gte." + since + "&limit=5000", {
          headers: { "apikey": SUPABASE_ANON_KEY, "Authorization": "Bearer " + SUPABASE_ANON_KEY }
        }).then(function (r) { return r.ok ? r.json() : []; }).then(function (rows) {
          (rows || []).forEach(function (e) {
            TREND_SCORES[e.product_slug] = (TREND_SCORES[e.product_slug] || 0) + (e.event_type === "buy_click" ? 3 : 1);
          });
          if (Object.keys(TREND_SCORES).length) renderHomeRows();
        }).catch(function () {});
      }

      /* ---------------- Rendering: chips & categories ---------------- */
      function catHasProducts(key) { return PRODUCTS.some(function (p) { return p.category === key; }); }
      function visibleCats() { return ALL_CATS.filter(function (c) { return catHasProducts(c.key); }); }
      function renderChips() {
        if (!$("chipRow")) return;
        $("chipRow").innerHTML = CHIP_CATS.filter(function (c) { return c.key === "all" || catHasProducts(c.key); }).map(function (c) {
          var active = state.category === c.key;
          return '<button class="chip' + (active ? " on" : "") + '" data-cat="' + c.key + '" role="tab" aria-selected="' + active + '">' +
            '<span class="ic"' + (active ? '' : ' style="background:' + c.color + '1f"') + '><span style="color:' + c.color + ';display:contents">' + ICONS[c.icon] + '</span></span>' + esc(c.label) + '</button>';
        }).join("");
        Array.prototype.forEach.call($("chipRow").querySelectorAll(".chip"), function (b) {
          b.addEventListener("click", function () { setCategory(b.getAttribute("data-cat")); });
        });
      }
      function renderCatGrid() {
        /* Categories (Majid, 24 Dec 2026): professional horizontal
           scrolling line of category tiles only — no Explore More cards
           between them (removed same day at his request). */
        var tiles = [];
        ALL_CATS.forEach(function (c) {
          tiles.push('<button class="cat-tile' + (state.category === c.key ? " on" : "") + '" data-cat="' + c.key + '">' +
            '<span class="ic" style="background:' + c.color + '1f;color:' + c.color + '">' + ICONS[c.icon] + '</span>' +
            '<span class="cat-name">' + esc(c.label) + '</span></button>');
        });
        $("catGrid").innerHTML = tiles.join("");
        Array.prototype.forEach.call($("catGrid").querySelectorAll(".cat-tile"), function (b) {
          b.addEventListener("click", function () {
            state.category = b.getAttribute("data-cat");
            renderCatGrid(); renderCatProducts();
          });
        });
        bindExplore($("catGrid"));
      }
      function bindExplore(root) {
        Array.prototype.forEach.call(root.querySelectorAll("[data-explore]"), function (b) {
          b.addEventListener("click", function () {
            state.category = b.getAttribute("data-explore");
            renderCatGrid(); renderCatProducts();
            var t = $("catProductsTitle");
            if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        });
      }
      function renderCatProducts() {
        var wrap = $("catProducts");
        if (!wrap) return;
        if (state.category === "all") {
          /* All: one horizontal scrolling row per category (not only
             downward scroll), one professional Explore More button
             beside each category heading. */
          /* Majid 26 Dec 2026: category heading line removed completely. */
          var _ct=$("catProductsTitle"); if(_ct&&_ct.parentElement)_ct.parentElement.style.display="none";
          wrap.className = "cat-rows";
          wrap.innerHTML = ALL_CATS.map(function (c) {
            var list = PRODUCTS.filter(function (p) { return p.category === c.key; });
            if (!list.length) return "";
            return '<section class="hrow-sec"><div class="hrow-head"><div><h2>' + esc(c.label) + '</h2></div>' +
              '<button class="see-all explore-btn" data-explore="' + c.key + '" aria-label="Explore more ' + esc(c.label) + '">Explore More' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></button></div>' +
              '<div class="hrow">' + list.slice(0, 10).map(function (p) { return cardHtml(p, false); }).join("") +
              '</div></section>';
          }).join("") || '<div class="empty"><b>No products yet</b>New products are coming soon.</div>';
          bindCards(wrap); bindExplore(wrap);
          return;
        }
        var list = PRODUCTS.filter(function (p) { return p.category === state.category; });
        var _ct2=$("catProductsTitle"); if(_ct2&&_ct2.parentElement)_ct2.parentElement.style.display="";
        $("catProductsTitle").textContent = CAT_LABEL[state.category] || "Products";
        wrap.className = "grid";
        wrap.innerHTML = list.length ? list.map(function (p) { return cardHtml(p, false); }).join("")
          : '<div class="empty"><b>No products yet</b>New products in this category are coming soon.</div>';
        bindCards(wrap);
      }
      function renderDeals() {
        var sorted = PRODUCTS.slice().sort(function (a, b) { return b.off - a.off; });
        var dg = $("dealsGrid");
        if (dg) { dg.innerHTML = sorted.map(function (p) { return cardHtml(p, false); }).join(""); bindCards(dg); }
        var hg = $("discountGrid");
        if (hg) { hg.innerHTML = sorted.slice(0, 6).map(function (p) { return cardHtml(p, false); }).join(""); bindCards(hg); }
      }
      function setCategory(key, fromRoute) {
        state.category = key;
        renderChips();
        renderProducts();
        try { var u = key === "all" ? "/" : "/category/" + key + "/"; if (!fromRoute && location.pathname !== u && location.pathname.indexOf("/product/") !== 0) history.pushState(null, "", u); } catch (e) {}
      }

      /* ---------------- Rendering: products ---------------- */
      function starsHtml(rating, reviews) {
        var s = "";
        for (var i = 0; i < 5; i++) s += ICONS.star;
        return '<span class="svgs">' + s + '</span> ' + rating.toFixed(1) + ' (' + reviews + ')';
      }
      function visibleProducts() {
        return PRODUCTS.filter(function (p) {
          if (state.category !== "all" && p.category !== state.category) return false;
          if (state.query) {
            var hay = (p.name + " " + (p.kw || "") + " " + (CAT_LABEL[p.category] || "")).toLowerCase();
            var words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
            for (var wi = 0; wi < words.length; wi++) if (hay.indexOf(words[wi]) === -1) return false;
          }
          var f = state.filters;
          if (state.filtersActive) {
            if (f.maxPrice && p.price > f.maxPrice) return false;
            if (f.minPrice && p.price < f.minPrice) return false;
            if (f.color && !p.variants.some(function (v) { return colorFamily(v) === f.color; })) return false;
            if (f.rating && p.rating < f.rating) return false;
            if (f.ship && !p.freeShip) return false;
            if (f.fast && !p.fast) return false;
            if (f.sale && !p.sale) return false;
          }
          return true;
        });
      }
      function imgUrl(u,size){return u?String(u).replace(/_\.avif$/i,"").replace(/\.avif$/i,".jpg").replace(/_\d+x\d+q\d+/,"_"+size+"x"+size+"q80"):u;}
      /* Photo safety (25 Dec 2026): AVIF photos do not open on many mobile
         browsers, so imgUrl serves JPG/WebP instead. If any photo still
         fails, retry once without AVIF, then once at original size. */
      document.addEventListener("error",function(e){var t=e.target;if(!t||t.tagName!=="IMG"||!t.src)return;var n=+(t.dataset.imgRetry||0);if(n>=2)return;t.dataset.imgRetry=n+1;var src=t.src.replace(/_\.avif($|\?)/i,"$1").replace(/\.avif($|\?)/i,".jpg$1");if(n===1)src=src.replace(/_\d+x\d+q\d+/,"_960x960q75");if(src!==t.src)t.src=src;},true);
      function cardHtml(p, wide, eager) {
        var loved = wishlist.indexOf(p.id) !== -1;
        /* Majid's decision (23 Dec 2026): clicking the card picture goes
           straight to the AliExpress affiliate link (new tab), where the
           shopper picks colour/size. The prerendered /product/<slug>/ pages,
           sitemap and schema stay for Google; only the card click changed.
           No affiliate link = picture is not a link and Buy Now stays hidden. */
        var img = '<img src="' + imgUrl(p.img,350) + '" alt="' + esc(p.alt || p.name) + '" title="' + esc(p.name) + '" width="350" height="350" ' + (eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"') + ' decoding="async" data-pid="' + p.id + '" data-cycle="' + esc((p.variants || []).map(function (v) { return imgUrl(v.img,350); }).filter(Boolean).join("|")) + '" />';
        var media = p.link
          ? '<a href="' + esc(p.link) + '" target="_blank" rel="sponsored nofollow noopener" data-buy="' + p.id + '" data-buy-loc="product_card_image" aria-label="Buy ' + esc(p.name) + ' on AliExpress" style="display:block">' + img + '</a>'
          : '<span style="display:block">' + img + '</span>';
        return '<article class="card' + (wide ? " wide-card" : "") + '">' +
          '<div class="card-media">' + media +
            (p.off > 0 ? '<span class="badge-off">-' + p.off + '%</span>' : '') +
            '<button class="wish-btn' + (loved ? " loved" : "") + '" data-wish="' + p.id + '" aria-label="Save ' + esc(p.name) + ' to wishlist">' + ICONS.heart + '</button>' +
          '</div>' +
          '<div class="card-body">' +
            '<span class="price-row"><span class="price">' + money(p.price) + '</span>' + (p.off > 0 ? '<span class="price-old">' + money(p.old) + '</span>' : '') + (p.rating > 0 ? '<span class="card-rating" aria-label="Rated ' + p.rating.toFixed(1) + ' out of 5">' + p.rating.toFixed(1) + ' <span class="card-star" aria-hidden="true">★</span></span>' : '') + '</span>' +
            (p.link
              ? '<a class="buy-card-btn" style="text-decoration:none" href="' + esc(p.link) + '" target="_blank" rel="sponsored nofollow noopener" data-buy="' + p.id + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M2 3h3l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h7.9a1.5 1.5 0 0 0 1.5-1.2L20.5 7H6"/></svg> Buy Now</a>'
              : '') +
          '</div></article>';
      }
      function bindCards(root) {
        Array.prototype.forEach.call(root.querySelectorAll("[data-add]"), function (el) {
          el.addEventListener("click", function () { addToCart(el.getAttribute("data-add"), 1); });
        });
        Array.prototype.forEach.call(root.querySelectorAll("[data-buy]"), function (el) {
          el.addEventListener("click", function (e) { if (el.tagName === "A" && el.getAttribute("href")) { logProductEvent(byId(el.getAttribute("data-buy")), "buy_click"); trackEvent("affiliate_outbound_click", byId(el.getAttribute("data-buy")), { link_location: el.getAttribute("data-buy-loc") || "product_card" }); return; } e.preventDefault(); buyNow(el.getAttribute("data-buy"), 1); });
        });
        Array.prototype.forEach.call(root.querySelectorAll("[data-wish]"), function (el) {
          el.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); toggleWish(el.getAttribute("data-wish")); });
        });
        wireFallbacks(root);
      }

      function rowHtml(cls,title,sub,tag,list){
        if(!list.length) return "";
        return '<section class="hrow-sec '+cls+'"><div class="hrow-head"><div><h2>'+title+'</h2>'+(sub?'<span class="sub">'+sub+'</span>':'')+'</div><span class="hrow-tag">'+tag+'</span></div><div class="hrow">'+list.map(function(p){return cardHtml(p,false);}).join("")+'</div></section>';
      }
      function renderHomeRows(){
        var wrap=$("homeRows"); if(!wrap) return;
        var winter=PRODUCTS.filter(function(p){return p.category==="winter";});
        var party=PRODUCTS.filter(function(p){return /dress|skirt|velvet|satin|christmas|new year|earring/i.test(p.name+" "+(p.kw||""));});
        var foot=PRODUCTS.filter(function(p){return p.category==="footwear"||/boot|sneaker|slipper|shoe/i.test(p.name);});
        var acc=PRODUCTS.filter(function(p){return p.category==="accessories"||/glove|beanie|hat|scarf|earmuff|balaclava|neck|socks|earring/i.test(p.name);});
        var deals=PRODUCTS.slice().sort(function(a,b){return b.off-a.off;}).slice(0,10);
        var scored = PRODUCTS.map(function(p){ return { p: p, s: TREND_SCORES[SLUGS[p.id] || p.id] || 0 }; })
          .filter(function(x){ return x.s > 0; }).sort(function(a,b){ return b.s - a.s; }).slice(0,10).map(function(x){ return x.p; });
        var trendingRow = scored.length >= 3
          ? rowHtml("row-trending","Trending Now","","Trending",scored)
          : rowHtml("row-trending","New & Popular Picks","","New Picks",PRODUCTS.slice().sort(function(a,b){ return String(b.added||"").localeCompare(String(a.added||"")); }).slice(0,10));
        wrap.innerHTML=
          trendingRow+
          rowHtml("row-winter","Trending Winter Fashion","","Top Winter Finds",winter)+
          rowHtml("row-party","Dresses & Party Looks","","Party Season",party)+
          rowHtml("row-foot","Footwear","","Step In Style",foot)+
          rowHtml("row-acc","Accessories & Warm Extras","","Finishing Touch",acc)+
          rowHtml("row-deals","Big Discount Deals","","Up to 76% OFF",deals);
        bindCards(wrap);
        Array.prototype.forEach.call(wrap.querySelectorAll("[data-scrollto]"),function(b){b.addEventListener("click",function(){var t=document.querySelector(b.getAttribute("data-scrollto"));if(t)t.scrollIntoView({behavior:"smooth",block:"start"});});});
        Array.prototype.forEach.call(wrap.querySelectorAll("[data-midcat]"),function(b){b.addEventListener("click",function(){setCategory(b.getAttribute("data-midcat"));var t=$("productsTitle");if(t)t.scrollIntoView({behavior:"smooth",block:"start"});});});
      }
      function renderProducts() {
        var list = visibleProducts();
        var bkey = state.category + "|" + state.query + "|" + (state.filtersActive ? JSON.stringify(state.filters) : "");
        if (bkey !== state.browseKey) { state.browseKey = bkey; state.shown = 24; }
        var browsing = !state.query && !state.filtersActive && state.category === "all";
        var title = "Featured Products";
        if (state.query) title = "Search Results";
        else if (state.filtersActive) title = "Filtered Products";
        else if (state.category !== "all") title = CAT_LABEL[state.category] || "Products";
        $("productsTitle").textContent = title;

        var note = $("resultsNote");
        if (!browsing) {
          note.hidden = false;
          note.textContent = list.length + (list.length === 1 ? " product" : " products") + " found" +
            (state.query ? ' for "' + state.query + '"' : "") + ".";
        } else note.hidden = true;

        var grid = $("productGrid");
        var wsec = $("homeRows");

        var lm = $("loadMoreWrap");
        if (!lm) { lm = document.createElement("div"); lm.id = "loadMoreWrap"; grid.parentNode.insertBefore(lm, grid.nextSibling); }
        if (!list.length) {
          grid.innerHTML = '<div class="empty"><b>No products found</b>Nothing matches here yet — new deals are added to OurShop regularly. Try another category or clear the filters.</div>';
          lm.innerHTML = "";
          wsec.style.display = "none";
          return;
        }

        grid.className = browsing ? "hrow" : "grid";
        if (browsing) {
          /* Default home: Featured picks on top, then the full winter grid to scroll through */
          var featured = list.filter(function (p) { return p.featured; });
          grid.innerHTML = featured.map(function (p, i) { return cardHtml(p, false, i < 4); }).join("");
          bindCards(grid);
          lm.innerHTML = "";
          wsec.style.display = "";
          renderHomeRows();
        } else {
          /* Search / filter / category: first 24, then Load More */
          grid.innerHTML = list.slice(0, state.shown).map(function (p) { return cardHtml(p, false); }).join("");
          bindCards(grid);
          wsec.style.display = "none";
          if (list.length > state.shown) {
            lm.innerHTML = '<button class="load-more-btn" id="loadMoreBtn">Load More (' + (list.length - state.shown) + ' more)</button>';
            $("loadMoreBtn").addEventListener("click", function () { state.shown += 24; renderProducts(); });
          } else lm.innerHTML = "";
        }
      }

      /* ---------------- Wishlist ---------------- */
      function saveWish() { try { localStorage.setItem("ourshop-wishlist", JSON.stringify(wishlist)); } catch (e) {} }
      function toggleWish(id) {
        var i = wishlist.indexOf(id);
        if (i === -1) { wishlist.push(id); trackEvent("add_to_wishlist", byId(id)); toast("Saved to your wishlist"); }
        else { wishlist.splice(i, 1); toast("Removed from wishlist"); }
        saveWish();
        updateBadges();
        renderProducts();
        renderCatProducts();
        renderDeals();
        renderHomeRows();
        renderWishlist();
        syncDetailWish();
      }
      function renderWishlist() {
        var wrap = $("wishList");
        if (!wishlist.length) {
          wrap.innerHTML = '<div class="empty"><b>Your wishlist is empty</b>Tap the heart on any product and it will be saved here in this browser — no account needed.</div>';
          return;
        }
        wrap.innerHTML = wishlist.map(function (id) {
          var p = byId(id);
          if (!p) return "";
          return '<div class="cart-item wish-item">' +
            '<img src="' + imgUrl(p.img,350) + '" alt="' + esc(p.alt || p.name) + '" title="' + esc(p.name) + '" width="350" height="350" loading="lazy" decoding="async" data-pid="' + p.id + '" />' +
            '<div class="info"><div class="nm">' + esc(p.name) + '</div>' +
            '<div class="pr">' + money(p.price) + (p.off > 0 ? ' <span class="wish-old">' + money(p.old) + '</span> <span class="wish-off">-' + p.off + '%</span>' : '') + '</div>' +
            '<div class="row2">' + (p.link
              ? '<a class="buy-btn wish-buy" href="' + esc(p.link) + '" target="_blank" rel="sponsored nofollow noopener" data-wlink="' + p.id + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M2 3h3l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h7.9a1.5 1.5 0 0 0 1.5-1.2L20.5 7H6"/></svg> Buy Now</a>'
              : '') + '</div></div>' +
            '<button class="rm-btn" data-wrm="' + p.id + '" aria-label="Remove from wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
        }).join("");
        Array.prototype.forEach.call(wrap.querySelectorAll("[data-wlink]"), function (b) {
          b.addEventListener("click", function () { trackEvent("affiliate_outbound_click", byId(b.getAttribute("data-wlink")), { link_location: "wishlist" }); });
        });
        Array.prototype.forEach.call(wrap.querySelectorAll("[data-wbuy]"), function (b) {
          b.addEventListener("click", function () { var p = byId(b.getAttribute("data-wbuy")); if (p && p.url) window.open(p.url, "_blank", "noopener"); });
        });
        Array.prototype.forEach.call(wrap.querySelectorAll("[data-wrm]"), function (b) {
          b.addEventListener("click", function () { toggleWish(b.getAttribute("data-wrm")); });
        });
        wireFallbacks(wrap);
      }

      /* ---------------- Cart ---------------- */
      function cartCount() { var n = 0; for (var k in cart) n += cart[k]; return n; }
      function addToCart(id, qty) {
        cart[id] = (cart[id] || 0) + qty;
        if (!cartSelected) cartSelected = id;
        updateBadges();
        toast("Added to cart — " + byId(id).name);
      }
      function buyNow(id, qty) {
        var p = byId(id);
        if (p.link) { trackEvent("affiliate_outbound_click", p, { link_location: "buy_now" }); window.open(p.link, "_blank", "noopener"); return; }
        $("retailerProdName").textContent = p.name;
        openSheet("retailerModal");
      }
      function updateBadges() {
        $("wishBadge").hidden = wishlist.length === 0; $("wishBadge").textContent = wishlist.length;
      }
      function renderCart() {
        var wrap = $("cartList");
        var ids = Object.keys(cart);
        if (!ids.length) {
          wrap.innerHTML = '<div class="empty"><b>Your cart is empty</b>Add a deal you like, then select one item here to continue to the retailer.</div>';
          $("cartSummaryWrap").innerHTML = "";
          return;
        }
        wrap.innerHTML = ids.map(function (id) {
          var p = byId(id);
          var sel = cartSelected === id;
          return '<div class="cart-item">' +
            '<img src="' + imgUrl(p.img,220) + '" alt="' + esc(p.alt || p.name) + '" title="' + esc(p.name) + '" width="220" height="220" loading="lazy" decoding="async" data-pid="' + p.id + '" />' +
            '<div class="info"><div class="nm">' + esc(p.name) + '</div><div class="pr">' + money(p.price) + '</div>' +
            '<label class="pick' + (sel ? " sel" : "") + '"><input type="radio" name="pickOne" data-pick="' + id + '"' + (sel ? " checked" : "") + ' /> Select One for checkout</label>' +
            '<div class="row2"><span class="qty sm"><button data-dec="' + id + '" aria-label="Decrease quantity">−</button><span class="n">' + cart[id] + '</span><button data-inc="' + id + '" aria-label="Increase quantity">+</button></span></div></div>' +
            '<button class="rm-btn" data-rm="' + id + '" aria-label="Remove from cart">' + ICONS.trash + '</button></div>';
        }).join("");
        wireFallbacks(wrap);
        Array.prototype.forEach.call(wrap.querySelectorAll("[data-pick]"), function (r) {
          r.addEventListener("change", function () { cartSelected = r.getAttribute("data-pick"); renderCart(); });
        });
        Array.prototype.forEach.call(wrap.querySelectorAll("[data-inc]"), function (b) {
          b.addEventListener("click", function () { cart[b.getAttribute("data-inc")]++; updateBadges(); renderCart(); });
        });
        Array.prototype.forEach.call(wrap.querySelectorAll("[data-dec]"), function (b) {
          b.addEventListener("click", function () {
            var id = b.getAttribute("data-dec");
            cart[id]--;
            if (cart[id] <= 0) { delete cart[id]; if (cartSelected === id) cartSelected = null; }
            updateBadges(); renderCart();
          });
        });
        Array.prototype.forEach.call(wrap.querySelectorAll("[data-rm]"), function (b) {
          b.addEventListener("click", function () {
            var id = b.getAttribute("data-rm");
            delete cart[id];
            if (cartSelected === id) cartSelected = null;
            updateBadges(); renderCart(); toast("Removed from cart");
          });
        });

        var subtotal = ids.reduce(function (sum, id) { return sum + byId(id).price * cart[id]; }, 0);
        $("cartSummaryWrap").innerHTML =
          '<div class="summary">' +
            '<div class="line"><span>Subtotal:</span><b>' + money(subtotal) + '</b></div>' +
            '<div class="line"><span>Shipping:</span><span class="free">Free</span></div>' +
            '<div class="total"><span>Total:</span><b>' + money(subtotal) + '</b></div>' +
            '<button class="checkout-btn" id="checkoutBtn"' + (cartSelected ? "" : " disabled") + '>Proceed to Checkout ' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button>' +
          '</div>' +
          '<p class="affil-note"><b>How checkout works:</b> OurShop does not take payment. Select <b>one</b> item above, then Proceed to Checkout opens that product on the retailer\'s website, where you pay and arrange delivery. Repeat for each item you want.</p>';
        $("checkoutBtn").addEventListener("click", function () {
          if (!cartSelected) { toast("Select one item first"); return; }
          var sp = byId(cartSelected);
          if (sp.link) { window.open(sp.link, "_blank", "noopener"); return; }
          $("retailerProdName").textContent = sp.name;
          openSheet("retailerModal");
        });
      }

      /* ---------------- Product detail ---------------- */
      function openDetail(id) {
        logProductEvent(byId(id), "view");
        var p = byId(id);
        if (!p) return;
        state.prevView = state.view;
        state.detailId = id;
        state.detailQty = 1;
        state.detailColor = p.variants[0].hex;
        $("detailImg").src = imgUrl(p.img,750);
        $("detailImg").alt = p.alt;
        $("detailImg").setAttribute("data-pid", p.id);
        wireFallbacks($("detailImg").parentNode);
        var gal = [{ src: p.img, label: p.variants[0].name }];
        p.variants.forEach(function (v) {
          if (v.img && !gal.some(function (g) { return g.src === v.img; })) gal.push({ src: v.img, label: v.name });
        });
        (p.gallery || []).forEach(function (g) {
          if (!gal.some(function (x) { return x.src === g.src; })) gal.push(g);
        });
        state.detailGallery = gal;
        state.detailImgSrc = p.img;
        renderThumbs();
        $("detailOff").textContent = "-" + p.off + "%";
        $("detailName").textContent = p.name;
        $("detailBuy").setAttribute("href", p.link || "#");
        $("detailBuy").style.display = p.link ? "" : "none";
        var sb = $("stickyBuy");
        if (sb) { sb.setAttribute("href", p.link || "#"); sb.style.display = p.link ? "" : "none"; }
        var sbp = $("stickyPrice"); if (sbp) sbp.textContent = money(p.price);
        var _ds = $("detailStars"); if (p.rating > 0 && p.reviewsFull && p.reviewsFull !== "0") { _ds.style.display = ""; _ds.innerHTML = starsHtml(p.rating, p.reviewsFull + " reviews"); } else { _ds.style.display = "none"; _ds.innerHTML = ""; }
        var extra = "";
        if (p.sold) extra += "<b>" + esc(p.sold) + "</b> on the retailer's site.";
        if (p.welcome) extra += " New shoppers: <b>Welcome deal $" + p.welcome + "</b> (max 1 pc) may apply on the retailer's site — the regular price above is the standard listing price.";
        if (p.note) extra += " " + esc(p.note);
        $("detailExtra").innerHTML = extra;
        var _dd = (typeof PRODUCT_DESCS !== "undefined" && PRODUCT_DESCS[SLUGS[id] || id]) || p.desc || "";
        $("detailDesc").textContent = _dd;
        $("detailPrice").textContent = money(p.price);
        $("detailOld").textContent = money(p.old);
        $("detailOld").style.display = p.off > 0 ? "" : "none";
        $("detailOffPill").textContent = p.off + "% OFF";
        $("detailOffPill").style.display = p.off > 0 ? "" : "none";
        var _do = $("detailOff"); if (_do) _do.style.display = p.off > 0 ? "" : "none";
        renderDetailSwatches();
        syncDetailWish();
        try { var pu = "/product/" + (SLUGS[id] || id) + "/"; if (location.pathname !== pu) history.pushState(null, "", pu); } catch (e) {}
        updatePageMeta(p);
        var dc = $("detailChecked");
        if (dc) dc.textContent = "Price confirmed at checkout.";
        trackEvent("view_item", p);
        showView("detail");
      }
      function renderDetailSwatches() {
        var p = byId(state.detailId);
        var sel = null;
        p.variants.forEach(function (v) { if (v.hex === state.detailColor) sel = v; });
        if (!sel) sel = p.variants[0];
        $("detailColorName").textContent = sel.name;
        if (sel.price) $("detailPrice").textContent = money(sel.price);
        var hasPhotos = p.variants.some(function (v) { return v.img; });
        $("detailColorCount").textContent = p.variants.length + (p.variants.length === 1 ? " colour" : " colours");
        $("detailSwatches").innerHTML = p.variants.map(function (v) {
          var on = state.detailColor === v.hex;
          return '<button class="color-chip' + (on ? " on" : "") + '" data-color="' + v.hex + '" aria-pressed="' + on + '" aria-label="Colour ' + esc(v.name) + '">' +
            '<span class="dotc" style="background:' + v.hex + '"></span>' + esc(v.name) + '</button>';
        }).join("");
        Array.prototype.forEach.call($("detailSwatches").querySelectorAll(".color-chip"), function (b) {
          b.addEventListener("click", function () {
            state.detailColor = b.getAttribute("data-color");
            renderDetailSwatches();
            var v = null;
            p.variants.forEach(function (x) { if (x.hex === state.detailColor) v = x; });
            if (v && v.img) setDetailImage(v.img);
          });
        });
      }
      function renderThumbs() {
        var gal = state.detailGallery || [];
        var wrap = $("detailThumbs");
        if (!wrap) return;
        if (gal.length <= 1) { wrap.innerHTML = ""; wrap.style.display = "none"; return; }
        wrap.style.display = "";
        wrap.innerHTML = gal.map(function (g) {
          var on = state.detailImgSrc === g.src;
          return '<button class="thumb' + (on ? " on" : "") + '" data-thumb="' + g.src + '" aria-label="View photo: ' + esc(g.label) + '" aria-pressed="' + on + '"><img src="' + g.src + '" alt="' + esc(g.label) + '" width="120" height="120" loading="lazy" decoding="async" data-pid="' + state.detailId + '" /></button>';
        }).join("");
        Array.prototype.forEach.call(wrap.querySelectorAll("[data-thumb]"), function (b) {
          b.addEventListener("click", function () { setDetailImage(b.getAttribute("data-thumb")); });
        });
        wireFallbacks(wrap);
      }
      function setDetailImage(src) {
        state.detailImgSrc = src;
        $("detailImg").src = imgUrl(src,750);
        var p = byId(state.detailId);
        if (p) {
          var match = null;
          p.variants.forEach(function (v) { if (v.img === src) match = v; });
          if (match && state.detailColor !== match.hex) {
            state.detailColor = match.hex;
            renderDetailSwatches();
          }
        }
        renderThumbs();
      }
      function syncDetailWish() {
        var loved = wishlist.indexOf(state.detailId) !== -1;
        var b = $("detailWish");
        b.style.color = loved ? "#f43f5e" : "#8d84a8";
        b.querySelector("svg").style.fill = loved ? "#f43f5e" : "none";
      }

      /* ---------------- Sheets ---------------- */
      function openSheet(id) { $(id).classList.add("open"); }
      function closeSheets() { Array.prototype.forEach.call(document.querySelectorAll(".overlay"), function (o) { o.classList.remove("open"); }); }
      Array.prototype.forEach.call(document.querySelectorAll(".overlay"), function (o) {
        o.addEventListener("click", function (e) { if (e.target === o) closeSheets(); });
      });
      Array.prototype.forEach.call(document.querySelectorAll("[data-close]"), function (b) {
        b.addEventListener("click", closeSheets);
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheets(); });

      /* ---------------- Filters ---------------- */
      /* Prerendered pages may still carry the old price-slider markup;
         upgrade it in place to the price chips so every page matches. */
      function upgradeFilterSheet() {
        var slider = $("fPrice");
        if (slider && !$("fPrices")) {
          var group = slider.closest ? slider.closest(".f-group") : slider.parentNode;
          if (group) group.innerHTML =
            '<span class="f-title">Price</span>' +
            '<div class="price-chips" id="fPrices" role="group" aria-label="Filter by price">' +
            '<button class="price-chip on" data-min="0" data-max="0">All</button>' +
            '<button class="price-chip" data-min="0" data-max="10">Under $10</button>' +
            '<button class="price-chip" data-min="0" data-max="50">Under $50</button>' +
            '<button class="price-chip" data-min="0" data-max="100">Under $100</button>' +
            '<button class="price-chip" data-min="0" data-max="500">Under $500</button>' +
            '<button class="price-chip" data-min="100" data-max="0">$100+</button></div>';
        }
        var sale = $("fSale");
        if (sale && sale.parentNode && sale.parentNode.parentNode &&
            String(sale.parentNode.parentNode.className).indexOf("check-row") === -1) {
          var row = document.createElement("div");
          row.className = "check-row";
          sale.parentNode.parentNode.insertBefore(row, sale.parentNode);
          row.appendChild(sale.parentNode);
        }
      }
      upgradeFilterSheet();
      /* Colour filter (Majid, 24 Dec 2026): never a long grid of shades.
         Row 1 = permanent main colours, row 2 = the rest — two rows only,
         each scrolling sideways on mobile. Variants match by family, so
         "Dark Green" counts as Green, "Coffee" as Brown, and so on. */
      var COLOR_FAMILIES = [
        [{ key: "black", label: "Black", hex: "#1d1d21" }, { key: "white", label: "White", hex: "#f4f4f2" },
         { key: "grey", label: "Grey", hex: "#9a9aa1" }, { key: "red", label: "Red", hex: "#c1272d" },
         { key: "blue", label: "Blue", hex: "#33549c" }, { key: "green", label: "Green", hex: "#3f7a4e" },
         { key: "pink", label: "Pink", hex: "#eec3cd" }, { key: "brown", label: "Brown", hex: "#7a5230" }],
        [{ key: "beige", label: "Beige", hex: "#e3d3b8" }, { key: "navy", label: "Navy", hex: "#26304f" },
         { key: "purple", label: "Purple", hex: "#7c5cbf" }, { key: "yellow", label: "Yellow", hex: "#f2c230" },
         { key: "orange", label: "Orange", hex: "#e07b2a" }, { key: "gold", label: "Gold", hex: "#c9a227" },
         { key: "silver", label: "Silver", hex: "#c9ccd1" }, { key: "wine", label: "Burgundy", hex: "#722f37" }]
      ];
      function colorFamily(v) {
        var nm = String((v && v.name) || "").toLowerCase();
        if (/burgundy|wine|maroon/.test(nm)) return "wine";
        if (/navy|dark blue/.test(nm)) return "navy";
        if (/black/.test(nm)) return "black";
        if (/silver/.test(nm)) return "silver";
        if (/gold|champagne/.test(nm)) return "gold";
        if (/pink|rose|blush/.test(nm)) return "pink";
        if (/purple|violet|lavender|lilac/.test(nm)) return "purple";
        if (/white|cream|ivory/.test(nm)) return "white";
        if (/grey|gray|charcoal/.test(nm)) return "grey";
        if (/red/.test(nm)) return "red";
        if (/blue/.test(nm)) return "blue";
        if (/green|olive|army|mint|emerald|khaki green/.test(nm)) return "green";
        if (/yellow|mustard/.test(nm)) return "yellow";
        if (/orange|coral|apricot/.test(nm)) return "orange";
        if (/beige|khaki|taupe|oatmeal|camel|nude/.test(nm)) return "beige";
        if (/brown|coffee|chocolate|\btan\b/.test(nm)) return "brown";
        var m = /^#([0-9a-f]{6})$/i.exec(String((v && v.hex) || ""));
        if (!m) return "grey";
        var n = parseInt(m[1], 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
        var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 510;
        if (mx - mn < 24) return l > 0.88 ? "white" : (l < 0.16 ? "black" : "grey");
        var h = 0;
        if (mx === r) h = ((g - b) / (mx - mn)) % 6; else if (mx === g) h = (b - r) / (mx - mn) + 2; else h = (r - g) / (mx - mn) + 4;
        h = h * 60; if (h < 0) h += 360;
        if (h < 15 || h >= 345) return l < 0.3 ? "wine" : "red";
        if (h < 45) return l > 0.62 ? "beige" : (l < 0.32 ? "brown" : "orange");
        if (h < 70) return "yellow";
        if (h < 165) return "green";
        if (h < 255) return l < 0.28 ? "navy" : "blue";
        if (h < 290) return "purple";
        return "pink";
      }
      function renderFilterColors() {
        $("fColors").innerHTML = COLOR_FAMILIES.map(function (row) {
          return '<div class="f-swatch-row">' + row.map(function (c) {
            return '<button class="swatch' + (state.filters.color === c.key ? " on" : "") + '" data-fcolor="' + c.key +
              '" style="background:' + c.hex + '" aria-label="Filter by color ' + c.label + '" title="' + c.label + '"></button>';
          }).join("") + '</div>';
        }).join("");
        Array.prototype.forEach.call($("fColors").querySelectorAll("[data-fcolor]"), function (b) {
          b.addEventListener("click", function () {
            var c = b.getAttribute("data-fcolor");
            state.filters.color = state.filters.color === c ? null : c;
            renderFilterColors();
          });
        });
      }
      function resetFilters() {
        state.filters = { minPrice: 0, maxPrice: 0, color: null, rating: 0, ship: false, fast: false, sale: false };
        state.filtersActive = false;
        Array.prototype.forEach.call($("fPrices").querySelectorAll(".price-chip"), function (c) {
          c.classList.toggle("on", c.getAttribute("data-min") === "0" && c.getAttribute("data-max") === "0");
        });
        $("fSale").checked = false;
        Array.prototype.forEach.call($("fRatings").querySelectorAll(".rate-chip"), function (c) {
          c.classList.toggle("on", c.getAttribute("data-rate") === "0");
        });
        renderFilterColors();
      }

      /* ---------------- Share & deep links ---------------- */
      var SITE_URL = "https://ourshop.pages.dev";
      var SLUGS = {
        gloves: "winter-gloves", hoodie: "zipper-hoodie", slippers: "fluffy-slippers",
        bomber: "puffer-jacket", cardigan: "knitted-cardigan", socks: "thermal-socks",
        beanie: "winter-beanie", sneakers: "sneakers", pajamas: "thermal-pajamas", polo: "polo-shirt"
      };
      var STORE_SHARE_TEXT = "OurShop — Shop Smart, Live Better. Seasonal deals, final price confirmed at the retailer: " + SITE_URL + "/";
      function productUrl(p) { return SITE_URL + "/product/" + (SLUGS[p.id] || p.id) + "/"; }
      function productShareText(p) {
        return p.name + " — " + money(p.price) + (p.off > 0 ? " (was " + money(p.old) + ", -" + p.off + "% OFF)" : "") +
          " — final price confirmed at the retailer. Shop now: " + productUrl(p);
      }
      var shareCtx = null; // product id when sharing a product, null for the whole store
      function currentShare() {
        var p = shareCtx ? byId(shareCtx) : null;
        if (p) return { title: p.name + " — OurShop", text: productShareText(p), url: productUrl(p) };
        return { title: "OurShop — Shop Smart, Live Better", text: STORE_SHARE_TEXT, url: SITE_URL + "/" };
      }
      function openShare(productId) {
        shareCtx = productId || null;
        if (navigator.share) {
          var s0 = currentShare();
          navigator.share({ title: s0.title, text: s0.text, url: s0.url }).catch(function () {});
          return;
        }
        var p = shareCtx ? byId(shareCtx) : null;
        $("shareTitle").textContent = p ? "Share Product" : "Share OurShop";
        $("shareSub").textContent = p
          ? p.name + " — " + money(p.price) + " (was " + money(p.old) + ", -" + p.off + "% OFF). The link opens this product directly."
          : "Share this amazing store with your friends!";
        openSheet("shareSheet");
      }
      /* Older shared links used these short slugs; send them to the same product
         (openDetail rewrites the address bar to the correct slug). */
      var LEGACY_SLUGS = { "cardigan": "cardigan", "pajamas": "pajamas", "beanie-hat": "beanie" };
      /* SEO law (Majid, 23 Dec 2026): title 50-60 chars, keyword first;
         description 140-155 chars, key point first. Same builder as the
         prerendered static pages so dynamic meta never breaks the law. */
      var SEO_NAME_OVERRIDES = {
        "fluffy-slippers": "Women Fluffy Winter Indoor Slippers",
        "polo-shirt": "Men's Business Casual Polo Shirt",
        "puffer-jacket": "Women's Bomber Puffer Varsity Jacket",
        "winter-beanie": "Men Winter Knitted Hat with Earmuffs",
        "zipper-hoodie": "Men's Long Sleeve Zipper Hoodie",
        "winter-gloves": "Winter Warm Touchscreen Fleece Gloves",
        "knitted-cardigan": "Women Solid Knitted Cardigan Korean Jumper",
        "thermal-pajamas": "Women Thermal Pajamas Coral Velvet Set",
        "sneakers": "Men Casual Breathable Sport Sneakers",
        "chocolate-faux-fur-jacket": "Women Chocolate Cropped Faux Fur Jacket"
      };
      var SEO_PAD_RULES = [
        [/dress|gown|jumpsuit/, ["for Parties & Evenings", "Evening Occasion Look", "for Party Nights", "Occasion Look", "Evening Style", "Evening Look", "Occasion Style", "Party Ready"]],
        [/heel|sandal|slingback|mary jane/, ["for Parties & Evenings", "Occasion Footwear", "for Party Looks", "Party Footwear", "Evening Shoes", "Evening Look", "Occasion Style"]],
        [/boot|shoe|sneaker|slipper/, ["for Cold Winter Days", "Winter Footwear", "for Everyday Wear", "Cold Weather Pick", "Winter Shoes", "Everyday Shoes"]],
        [/coat|jacket|blazer|vest|bolero/, ["for Cold Winter Days", "Warm Winter Outerwear", "Winter Layering Pick", "Warm Winter Layer", "Winter Outerwear", "Winter Layer", "Warm Layer"]],
        [/blouse|party top/, ["Elegant Layering Pick", "for Party Outfits", "Elegant Style Pick", "Layering Essential", "Elegant Style"]],
        [/sweater|cardigan|hoodie|pullover|bodysuit|co-ord/, ["for Cosy Winter Days", "Cosy Winter Layering", "Winter Layering Pick", "Cosy Knit Style", "Winter Essential", "Winter Knit", "Cosy Style"]],
        [/skirt|trouser|pant|legging|tights/, ["for Winter Outfits", "Winter Outfit Essential", "Cold Weather Style", "Everyday Winter Style", "Winter Outfit Pick", "Winter Style", "Outfit Pick"]],
        [/scarf|hat|glove|earmuff|balaclava|warmer|sock/, ["for Cold Winter Days", "Cold Weather Essential", "Warm Winter Essential", "Winter Warmth Pick", "Cold Weather Pick", "Winter Warmth", "Warm Pick"]],
        [/earring|headband|clutch|bag/, ["for Parties & Evenings", "Occasion Accessory", "Party Accessory Pick", "Finishing Touch", "Evening Accessory", "Evening Look", "Party Pick"]],
        [/pajama|underwear/, ["for Cosy Winter Nights", "Cosy Winter Loungewear", "Warm Loungewear Pick", "Winter Loungewear"]]
      ];
      var SEO_PAD_DEFAULT = ["Winter Fashion Essential", "for Winter Outfits", "Seasonal Fashion Pick", "Winter Fashion Pick", "Everyday Style Pick"];
      function seoStem(w) { return w.slice(-3) === "ies" ? w.slice(0, -3) + "y" : (w.slice(-1) === "s" ? w.slice(0, -1) : w); }
      function seoDispName(p) {
        var slug = SLUGS[p.id] || p.id;
        return SEO_NAME_OVERRIDES[slug] || p.name;
      }
      function seoTitle(p) {
        var disp = seoDispName(p).replace(/\s+/g, " ").trim();
        var suffix = " — " + money(p.price) + " | OurShop";
        while (disp.length + suffix.length > 60 && disp.indexOf(" ") !== -1) {
          disp = disp.slice(0, disp.lastIndexOf(" ")).replace(/[ ,-]+$/, "");
        }
        if (disp.length + suffix.length >= 50) return disp + suffix;
        var low = disp.toLowerCase(), pads = SEO_PAD_DEFAULT, i, j;
        for (i = 0; i < SEO_PAD_RULES.length; i++) {
          if (SEO_PAD_RULES[i][0].test(low)) { pads = SEO_PAD_RULES[i][1].concat(SEO_PAD_DEFAULT); break; }
        }
        var nameWords = {};
        (low.match(/[a-z]+/g) || []).forEach(function (w) { nameWords[seoStem(w)] = true; });
        function padClash(pad) {
          var words = pad.toLowerCase().match(/[a-z]+/g) || [];
          for (var k = 0; k < words.length; k++) {
            if (words[k] !== "for" && words[k] !== "and" && nameWords[seoStem(words[k])]) return true;
          }
          return false;
        }
        var best = null, bestScore = 999;
        for (j = 0; j < pads.length; j++) {
          if (padClash(pads[j])) continue;
          var cand = disp + " " + pads[j], total = cand.length + suffix.length;
          if (total >= 50 && total <= 60 && Math.abs(total - 56) < bestScore) {
            bestScore = Math.abs(total - 56); best = cand;
          }
        }
        if (best) return best + suffix;
        var sorted = pads.slice().sort(function (a, b) { return a.length - b.length; });
        cand = disp;
        for (j = 0; j < sorted.length; j++) {
          if (!padClash(sorted[j]) && cand.length + 1 + sorted[j].length + suffix.length <= 60) {
            cand = cand + " " + sorted[j]; break;
          }
        }
        var small = ["Fashion Pick", "Style Essential", "for Winter", "Style", "Look"];
        for (j = 0; j < small.length && cand.length + suffix.length < 50; j++) {
          if (cand.toLowerCase().indexOf(small[j].toLowerCase()) === -1 &&
              cand.length + 1 + small[j].length + suffix.length <= 60) cand = cand + " " + small[j];
        }
        return cand + suffix;
      }
      function seoDesc(p) {
        var disp = seoDispName(p).replace(/\s+/g, " ").trim();
        var short = disp;
        while (short.length > 38 && short.indexOf(" ") !== -1) short = short.slice(0, short.lastIndexOf(" "));
        var off = p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0;
        var intro = short + " at OurShop for " + money(p.price) + (off ? ", " + off + "% off" : "") + ". ";
        var body = String(p.desc || "").replace(/\s+/g, " ").trim();
        var extra = (body + " See photos and colour options, then Buy Now continues to the retailer " +
          "where the final price, shipping options and delivery estimate for your address are shown at checkout.").trim();
        var closings = [
          " Buy Now continues to the retailer for checkout.",
          " Shipping options are shown at retailer checkout.",
          " Final price confirmed at retailer checkout.",
          " Buy Now goes to the retailer to order."
        ];
        var stopEnd = { a: 1, an: 1, the: 1, with: 1, for: 1, in: 1, on: 1, and: 1, to: 1, of: 1, or: 1, your: 1, its: 1, it: 1 };
        var best = null, sources = [body, extra];
        for (var si = 0; si < sources.length; si++) {
          for (var ci = 0; ci < closings.length; ci++) {
            var budget = 151 - intro.length - closings[ci].length;
            if (budget < 30 || !sources[si]) continue;
            var words = sources[si].split(" "), raw = "";
            for (var wi = 0; wi < words.length; wi++) {
              var next = raw ? raw + " " + words[wi] : words[wi];
              if (next.length > budget) break;
              raw = next;
            }
            if (!raw) continue;
            var fw = raw.replace(/[ ,;:]+$/, "").split(" ");
            while (fw.length && stopEnd[fw[fw.length - 1].toLowerCase().replace(/[.,]/g, "")]) fw.pop();
            var feat = fw.join(" ").replace(/[ ,;:]+$/, "");
            feat += (raw.length < sources[si].length && feat.slice(-1) !== ".") ? "…" :
              (feat.slice(-1) !== "." ? "." : "");
            var cand = intro + feat + closings[ci];
            if (cand.length >= 140 && cand.length <= 155) return cand;
            if (!best || Math.abs(cand.length - 148) < Math.abs(best.length - 148)) best = cand;
          }
        }
        return best || (intro + "Buy Now continues to the retailer for checkout.");
      }
      var HOME_TITLE = document.title;
      var HOME_DESC = (document.querySelector('meta[name="description"]') || {}).content || "";
      function updatePageMeta(p) {
        var canon = document.querySelector('link[rel="canonical"]');
        var ogUrl = document.querySelector('meta[property="og:url"]');
        var desc = document.querySelector('meta[name="description"]');
        if (p) {
          document.title = seoTitle(p);
          if (canon) canon.setAttribute("href", productUrl(p));
          if (ogUrl) ogUrl.setAttribute("content", productUrl(p));
          if (desc) desc.setAttribute("content", seoDesc(p));
        } else {
          document.title = HOME_TITLE;
          if (desc && HOME_DESC) desc.setAttribute("content", HOME_DESC);
          if (canon) canon.setAttribute("href", SITE_URL + "/");
          if (ogUrl) ogUrl.setAttribute("content", SITE_URL + "/");
        }
      }
      /* Clean product URLs (/product/<slug>) are canonical; old shared
         #product-<slug> links keep working and are rewritten to clean URLs
         by openDetail. */
      function routeFromHash() {
        var cm = /^\/category\/([a-z-]+)\/?$/.exec(location.pathname || "");
        if (cm) { setCategory(cm[1], true); showView("home"); return; }
        if ((location.pathname === "/" || location.pathname === "") && !(location.hash || "")) {
          if (state.category !== "all") { state.category = "all"; renderChips(); renderProducts(); }
          showView("home"); updatePageMeta(null); return;
        }
        var qm = /[?&]q=([^&]+)/.exec(location.search || "");
        if (qm) { state.query = decodeURIComponent(qm[1].replace(/\+/g, " ")); var si = $("searchInput"); if (si) si.value = state.query; var sf2 = $("searchForm"); if (sf2) sf2.classList.add("open"); var sb2 = $("headSearchBtn"); if (sb2) sb2.setAttribute("aria-expanded", "true"); renderProducts(); return; }

        var m = /^\/product\/([a-z0-9-]+)\/?$/.exec(location.pathname || "") ||
                /^#product-([a-z0-9-]+)$/.exec(location.hash || "");
        if (!m) return;
        for (var id in SLUGS) {
          if (SLUGS[id] === m[1]) { openDetail(id); return; }
        }
        if (LEGACY_SLUGS[m[1]]) openDetail(LEGACY_SLUGS[m[1]]);
      }
      function copyText(text, done) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, done);
        } else {
          var ta = document.createElement("textarea");
          ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(ta); done();
        }
      }


      /* ---------------- Rotating hero banner ---------------- */
      var bannerSlides = [], bannerIdx = 0, bannerTimer = null, bannerCurrentId = null;
      function buildBannerSlides() {
        var sorted = PRODUCTS.slice().sort(function (a, b) { return (b.off || 0) - (a.off || 0); });
        var picked = [], seenCat = {};
        for (var i = 0; i < sorted.length && picked.length < 5; i++) {
          var p = sorted[i];
          if (!p.img || seenCat[p.category]) continue;
          seenCat[p.category] = 1; picked.push(p);
        }
        for (var k = 0; k < sorted.length && picked.length < 5; k++) {
          if (sorted[k].img && picked.indexOf(sorted[k]) < 0) picked.push(sorted[k]);
        }
        bannerSlides = picked;
        var dots = $("bannerDots");
        if (dots) dots.innerHTML = picked.map(function (_, n) { return '<span' + (n === 0 ? ' class="on"' : '') + '></span>'; }).join("");
      }
      function showBannerSlide(n) {
        if (!bannerSlides.length) return;
        bannerIdx = ((n % bannerSlides.length) + bannerSlides.length) % bannerSlides.length;
        var p = bannerSlides[bannerIdx];
        bannerCurrentId = p.id; var bannerEl = document.querySelector(".banner");
        if (bannerEl) { bannerEl.classList.remove("g1", "g2", "g3", "g4"); bannerEl.classList.add("g" + ((bannerIdx % 4) + 1)); } var img = $("bannerImg"), title = $("bannerTitle"), sub = $("bannerSub"); var img = $("bannerImg"), title = $("bannerTitle"), sub = $("bannerSub");
        if (img) {
          img.style.opacity = "0";
          setTimeout(function () {
            img.src = imgUrl(p.img, 480);
            img.alt = p.alt || p.name;
            img.style.opacity = "1";
          }, 220);
        }
        if (title) title.textContent = bannerIdx === 0 ? "Seasonal Deals" : p.name;
        if (sub) sub.textContent = bannerIdx === 0
          ? "Hand-picked finds — final price confirmed at the retailer"
          : money(p.price) + (p.off ? "  ·  " + p.off + "% off at retailer" : "");
        var dots = $("bannerDots");
        if (dots) Array.prototype.forEach.call(dots.children, function (d, i) { d.className = i === bannerIdx ? "on" : ""; });
      }
      function startBannerRotation() {
        buildBannerSlides();
        if (bannerSlides.length < 2) return;
        showBannerSlide(0);
        if (bannerTimer) clearInterval(bannerTimer);
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        bannerTimer = setInterval(function () {
          if (state.view === "home" && !document.hidden) showBannerSlide(bannerIdx + 1);
        }, 4000);
      }

      /* ---------------- Events ---------------- */
      Array.prototype.forEach.call(document.querySelectorAll("[data-go]"), function (b) {
        b.addEventListener("click", function () { showView(b.getAttribute("data-go")); });
      });
      (function () {
        var btn = $("headSearchBtn") || $("headFavBtn");
        var form = $("searchForm");
        if (!btn || !form) return;
        /* Older prerendered pages still carry the heart button; turn it
           into the search toggle (wishlist lives in the bottom nav). */
        if (btn.id === "headFavBtn") {
          btn.id = "headSearchBtn";
          btn.setAttribute("aria-label", "Search products");
          btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>';
        }
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-controls", "searchForm");
        btn.addEventListener("click", function () {
          var open = form.classList.contains("open");
          if (open) {
            form.classList.remove("open");
            btn.setAttribute("aria-expanded", "false");
          } else {
            if (state.view === "detail") showView("home");
            form.classList.add("open");
            btn.setAttribute("aria-expanded", "true");
            var si = $("searchInput"); if (si) si.focus();
          }
        });
        form.addEventListener("keydown", function (e) {
          if (e.key === "Escape") { form.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.focus(); }
        });
      })();
      $("bellBtn").addEventListener("click", function () { openSheet("notifSheet"); $("bellDot").hidden = true; });
      $("nav-share").addEventListener("click", function () { openShare(null); });
      $("dnavShare").addEventListener("click", function () { openShare(null); });
      var footShareBtn = $("footShare"); if (footShareBtn) footShareBtn.addEventListener("click", function () { openShare(null); });
      $("detailShare").addEventListener("click", function () { openShare(state.detailId); });
      /* Banner product click also goes straight to AliExpress (Majid, 23 Dec
         2026); falls back to scrolling to products if no affiliate link. */
      function openBannerProduct() {
        var p = bannerCurrentId && byId(bannerCurrentId);
        if (p && p.link) { trackEvent("affiliate_outbound_click", p, { link_location: "banner" }); window.open(p.link, "_blank", "noopener"); return true; }
        return false;
      }
      $("shopNowBtn").addEventListener("click", function () {
        if (openBannerProduct()) return;
        showView("home");
        var target = $("winterSection");
        if (target) target.scrollIntoView({ block: "start" });
      });
      var bannerWrap = $("bannerImgWrap");
      if (bannerWrap) bannerWrap.addEventListener("click", function () { openBannerProduct(); });
      $("seeAllBtn").addEventListener("click", function () {
        state.category = "all"; state.query = ""; $("searchInput").value = "";
        resetFilters(); renderChips(); renderProducts();
        toast("Showing all products");
      });
      $("searchForm").addEventListener("submit", function (e) {
        e.preventDefault();
        trackEvent("search", null, { search_used: $("searchInput").value.trim() ? "yes" : "empty" });
        state.query = $("searchInput").value.trim();
        showView("home");
        renderProducts();
      });
      $("searchInput").addEventListener("input", function () {
        state.query = $("searchInput").value.trim();
        if (state.view !== "home") showView("home");
        renderProducts();
      });
      $("filterBtn").addEventListener("click", function () { openSheet("filterSheet"); });
      Array.prototype.forEach.call($("fPrices").querySelectorAll(".price-chip"), function (c) {
        c.addEventListener("click", function () {
          Array.prototype.forEach.call($("fPrices").querySelectorAll(".price-chip"), function (x) { x.classList.remove("on"); });
          c.classList.add("on");
        });
      });
      Array.prototype.forEach.call($("fRatings").querySelectorAll(".rate-chip"), function (c) {
        c.addEventListener("click", function () {
          Array.prototype.forEach.call($("fRatings").querySelectorAll(".rate-chip"), function (x) { x.classList.remove("on"); });
          c.classList.add("on");
        });
      });
      $("filterReset").addEventListener("click", function () { resetFilters(); renderProducts(); toast("Filters reset"); });
      $("filterApply").addEventListener("click", function () {
        var rateBtn = $("fRatings").querySelector(".rate-chip.on");
        var priceBtn = $("fPrices").querySelector(".price-chip.on");
        state.filters.minPrice = priceBtn ? parseInt(priceBtn.getAttribute("data-min"), 10) || 0 : 0;
        state.filters.maxPrice = priceBtn ? parseInt(priceBtn.getAttribute("data-max"), 10) || 0 : 0;
        state.filters.rating = rateBtn ? parseInt(rateBtn.getAttribute("data-rate"), 10) : 0;
        state.filters.ship = false;
        state.filters.fast = false; var ff=document.getElementById("fFast"); if(ff&&ff.parentElement)ff.parentElement.style.display="none";
        state.filters.sale = $("fSale").checked;
        state.filtersActive = true;
        closeSheets();
        showView("home");
        renderProducts();
        toast("Filters applied");
      });
      $("detailBack").addEventListener("click", function () {
        if (history.length > 1 && /^\/product\//.test(location.pathname)) { history.back(); }
        else showView(state.prevView === "detail" ? "home" : state.prevView);
      });
                        $("detailBuy").addEventListener("click", function (e) { var p = byId(state.detailId); if (p && p.link) { trackEvent("affiliate_outbound_click", p, { link_location: "product_detail" }); return; } e.preventDefault(); buyNow(state.detailId, state.detailQty); });
      var _sb = $("stickyBuy");
      if (_sb) _sb.addEventListener("click", function (e) { var p = byId(state.detailId); if (p && p.link) { trackEvent("affiliate_outbound_click", p, { link_location: "sticky_buy" }); return; } e.preventDefault(); });
      $("detailWish").addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); toggleWish(state.detailId); });
      $("wishClear").addEventListener("click", function () {
        wishlist = []; saveWish(); updateBadges(); renderProducts(); renderWishlist(); syncDetailWish();
        toast("Wishlist cleared");
      });
            $("shareWhats").addEventListener("click", function () {
        window.open("https://wa.me/?text=" + encodeURIComponent(currentShare().text), "_blank", "noopener");
      });
      $("shareFb").addEventListener("click", function () {
        var s = currentShare();
        window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(s.url) + "&quote=" + encodeURIComponent(s.text), "_blank", "noopener");
      });
      $("shareTw").addEventListener("click", function () {
        window.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(currentShare().text), "_blank", "noopener");
      });
      $("shareMore").addEventListener("click", function () {
        var s = currentShare();
        if (navigator.share) {
          navigator.share({ title: s.title, text: s.text, url: s.url }).catch(function () {});
        } else {
          copyText(s.url, function () { toast("Link copied"); });
        }
      });

      /* Colour preview rotation: card photos cycle through colours */
      setInterval(function () {
        Array.prototype.forEach.call(document.querySelectorAll("img[data-cycle]"), function (img) {
          var list = (img.getAttribute("data-cycle") || "").split("|").filter(Boolean);
          if (list.length < 2) return;
          var i = list.indexOf(img.getAttribute("src"));
          var next = list[(i + 1) % list.length];
          img.style.transform = "translateX(-22px)";
          img.style.opacity = "0";
          setTimeout(function () {
            img.style.transition = "none";
            img.src = next;
            img.style.transform = "translateX(22px)";
            requestAnimationFrame(function () {
              img.style.transition = "";
              img.style.transform = "translateX(0)";
              img.style.opacity = "1";
            });
          }, 300);
        });
      }, 7000);


      /* Password recovery: email link lands here with #access_token=...&type=recovery */
      (function () {
        var hash = location.hash || "";
        if (hash.indexOf("type=recovery") === -1) return;
        var m = hash.match(/access_token=([^&]+)/);
        if (!m) return;
        var token = decodeURIComponent(m[1]);
        var box = document.createElement("div");
        box.style.cssText = "position:fixed;inset:0;background:rgba(20,12,40,.72);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px";
        box.innerHTML = '<div style="background:#fff;border-radius:20px;padding:26px;max-width:380px;width:100%;font-family:inherit">' +
          '<h2 style="margin:0 0 6px;font-size:1.25rem">Set New Password</h2>' +
          '<p style="margin:0 0 16px;color:#6b6486;font-size:.9rem">Apna naya management password likhein. Agli baar sirf isi password se panel khulega, email nahi aayegi.</p>' +
          '<input id="recPass" type="password" placeholder="New password" style="width:100%;padding:13px 14px;border:1.5px solid #ddd6f3;border-radius:12px;font-size:1rem;box-sizing:border-box" />' +
          '<p id="recErr" style="color:#dc2626;font-size:.85rem;min-height:1.1em;margin:8px 0 0"></p>' +
          '<button id="recSave" style="width:100%;margin-top:10px;padding:14px;border:0;border-radius:12px;background:linear-gradient(135deg,#7c3aed,#f97316);color:#fff;font-size:1rem;font-weight:700;cursor:pointer">Save Password</button></div>';
        document.body.appendChild(box);
        document.getElementById("recSave").addEventListener("click", function () {
          var pw = document.getElementById("recPass").value;
          var err = document.getElementById("recErr");
          if (!pw || pw.length < 6) { err.textContent = "Password kam az kam 6 characters ka ho."; return; }
          err.textContent = "Saving...";
          fetch(SUPABASE_URL + "/auth/v1/user", {
            method: "PUT",
            headers: { "apikey": SUPABASE_ANON_KEY, "Authorization": "Bearer " + token, "Content-Type": "application/json" },
            body: JSON.stringify({ password: pw })
          }).then(function (r) {
            if (!r.ok) throw new Error("failed");
            box.innerHTML = '<div style="background:#fff;border-radius:20px;padding:26px;max-width:380px;width:100%;text-align:center"><h2 style="margin:0 0 8px">Password set ho gaya ✅</h2><p style="color:#6b6486;margin:0">Ab management panel mein apne Gmail aur isi password se login karein.</p></div>';
            try { history.replaceState(null, "", location.pathname); } catch (e) {}
          }).catch(function () { err.textContent = "Link expire ho gaya hoga. Nayi email mangwayein."; });
        });
      })();

      /* ---------------- Init ---------------- */
      renderChips();
      renderCatGrid();
      renderFilterColors();
      renderProducts();
      renderCatProducts();
      renderDeals();
      renderWishlist();
      updateBadges();
      /* Detail hero photo: if a backend photo fails and the product matches a
         built-in one, swap in the built-in photo URL. */
      $("detailImg").addEventListener("error", function () {
        var p = byId(state.detailId);
        var fb = productFallback(p, $("detailImg").getAttribute("src"));
        if (fb && $("detailImg").getAttribute("src") !== fb) $("detailImg").src = fb;
      });
      window.addEventListener("hashchange", routeFromHash);
      window.addEventListener("popstate", routeFromHash);
      routeFromHash();
      startBannerRotation();
      /* Built-in catalogue is already on screen; swap in live Supabase
         products if the backend returns any. */
      loadBackendProducts();
      loadTrendScores();
    

      (function () {
        if (window.__osBeacon) return; /* guard against double-inclusion */
        window.__osBeacon = 1;
        try {
          if (typeof SUPABASE_URL === "undefined" || typeof SUPABASE_ANON_KEY === "undefined") return;
          var sid = null;
          try { sid = sessionStorage.getItem("os_sid"); } catch (e) {}
          if (!sid) {
            sid = Math.random().toString(36).slice(2) + Date.now().toString(36);
            try { sessionStorage.setItem("os_sid", sid); } catch (e) {}
          }
          function send(type) {
            fetch(SUPABASE_URL + "/rest/v1/site_visits", {
              method: "POST",
              keepalive: true,
              headers: {
                "apikey": SUPABASE_ANON_KEY,
                "Authorization": "Bearer " + SUPABASE_ANON_KEY,
                "Content-Type": "application/json",
                "Prefer": "return=minimal"
              },
              body: JSON.stringify({
                session_id: sid,
                event_type: type,
                path: location.pathname,
                referrer: document.referrer || null,
                user_agent: navigator.userAgent.slice(0, 200)
              })
            }).catch(function () {});
          }
          send("pageview");
          setInterval(function () { if (!document.hidden) send("heartbeat"); }, 60000);
        } catch (e) {}
      })();
    

      /* Monetag in-page push (light format only; vignette removed 8 Dec 2026 per Majid:
         affiliate clicks + speed/UX first). Loads after page load + idle delay so it
         never blocks rendering or covers Buy Now during first interaction. */
      window.addEventListener("load", function () {
        setTimeout(function () {
          try { if (localStorage.getItem("ourshop-consent") !== "accepted") return; } catch (e) { return; }
          var s = document.createElement("script");
          s.dataset.zone = "12441510";
          s.src = "https://nap5k.com/tag.min.js";
          s.async = true;
          document.body.appendChild(s);
        }, 4000);
      });
    
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  var _consent = null; try { _consent = localStorage.getItem('ourshop-consent'); } catch (e) {}
  gtag('consent', 'default', { ad_storage: _consent === 'accepted' ? 'granted' : 'denied', analytics_storage: _consent === 'accepted' ? 'granted' : 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  gtag('js', new Date());
  gtag('config', 'G-CDBZGZKLK9');
  if (!_consent) {
    var _cb = document.createElement('div');
    _cb.setAttribute('role', 'region'); _cb.setAttribute('aria-label', 'Cookie consent');
    _cb.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:60;background:#1d1430;color:#fff;border-radius:16px;padding:14px 16px;font-size:.9rem;box-shadow:0 10px 30px rgba(0,0,0,.35);max-width:520px;margin:0 auto';
    _cb.innerHTML = '<p style="margin:0 0 10px">We use Google Analytics and advertising cookies only with your consent. Shopping works either way. <a href="/privacy/" style="color:#ffb37a">Privacy Policy</a></p><div style="display:flex;gap:10px"><button id="consentAccept" style="flex:1;min-height:44px;border:0;border-radius:999px;background:#ff7a1a;color:#fff;font-weight:800">Accept</button><button id="consentReject" style="flex:1;min-height:44px;border:1px solid #ffffff66;border-radius:999px;background:transparent;color:#fff;font-weight:800">Reject</button></div>';
    document.body.appendChild(_cb);
    var _choose = function (v) { try { localStorage.setItem('ourshop-consent', v); } catch (e) {} gtag('consent', 'update', { ad_storage: v === 'accepted' ? 'granted' : 'denied', analytics_storage: v === 'accepted' ? 'granted' : 'denied' }); _cb.remove(); };
    document.getElementById('consentAccept').addEventListener('click', function () { _choose('accepted'); });
    document.getElementById('consentReject').addEventListener('click', function () { _choose('rejected'); });
  }

  /* ================= OurShop notifications (25 Dec 2026) =================
     Professional web-push: soft prompt only after cookie consent, never on
     first paint, "Not now" remembered 14 days. Subscriptions live in
     Supabase (push_subscriptions); admin sends from the admin panel via the
     send-push Edge Function. Bell sheet shows latest site_notifications. */
  (function () {
    var VAPID_PUBLIC_KEY = "BAtQq4KyFlE7BUXiLkv_bfU5odv6vODqDtJ-ojdcOxeo5he0EtfLPCE-pZlzUVtRUBItLDqcn4-3sP3Jjzigd7Y";
    var SB_URL = "https://xgnrzmqobixmcdvlevzx.supabase.co";
    var SB_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhnbnJ6bXFvYml4bWNkdmxldnp4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NzkxNTcsImV4cCI6MjExMjE1NTE1N30.LXRyTLurePRoVq30NXufa2uOrk93j8ChEUJk-_GaaKA";
    var supported = ("serviceWorker" in navigator) && ("PushManager" in window) && ("Notification" in window);
    function consentOk() { try { var c = localStorage.getItem("ourshop-consent"); return c === "accepted" || c === "rejected"; } catch (e) { return false; } }
    function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
    function showToast(msg) {
      var t = document.getElementById("toast"); if (!t) return;
      t.textContent = msg; t.classList.add("show");
      setTimeout(function () { t.classList.remove("show"); }, 3200);
    }
    function rpc(name, body) {
      return fetch(SB_URL + "/rest/v1/rpc/" + name, {
        method: "POST",
        headers: { "apikey": SB_ANON, "Authorization": "Bearer " + SB_ANON, "Content-Type": "application/json" },
        body: JSON.stringify(body || {})
      });
    }
    function urlB64ToUint8(b64) {
      var pad = "=".repeat((4 - b64.length % 4) % 4);
      var raw = atob((b64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
      var out = new Uint8Array(raw.length);
      for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
      return out;
    }
    function keyB64(buf) {
      var bytes = new Uint8Array(buf), bin = "";
      bytes.forEach(function (b) { bin += String.fromCharCode(b); });
      return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    function subscribe() {
      return navigator.serviceWorker.register("/sw.js").then(function (reg) {
        return navigator.serviceWorker.ready.then(function () { return reg; });
      }).then(function (reg) {
        return reg.pushManager.getSubscription().then(function (existing) {
          return existing || reg.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlB64ToUint8(VAPID_PUBLIC_KEY)
          });
        });
      }).then(function (sub) {
        return rpc("subscribe_push", {
          p_endpoint: sub.endpoint,
          p_p256dh: keyB64(sub.getKey("p256dh")),
          p_auth: keyB64(sub.getKey("auth")),
          p_user_agent: navigator.userAgent.slice(0, 200)
        }).then(function (r) { if (!r.ok) throw new Error("save failed"); return sub; });
      });
    }
    function unsubscribe() {
      return navigator.serviceWorker.getRegistration("/").then(function (reg) {
        if (!reg) return null;
        return reg.pushManager.getSubscription();
      }).then(function (sub) {
        if (!sub) return null;
        var endpoint = sub.endpoint;
        return sub.unsubscribe().then(function () { return rpc("unsubscribe_push", { p_endpoint: endpoint }); });
      });
    }
    function enableNotifications() {
      if (!supported) { showToast("Notifications are not supported on this browser yet."); return Promise.resolve(false); }
      return Notification.requestPermission().then(function (perm) {
        if (perm !== "granted") {
          try { localStorage.setItem("ourshop-notif-prompt", String(Date.now() + 30 * 864e5)); } catch (e) {}
          showToast("No problem — you can enable notifications anytime from the bell icon.");
          return false;
        }
        return subscribe().then(function () {
          try { localStorage.setItem("ourshop-notif-on", "1"); } catch (e) {}
          if (window.gtag) window.gtag("event", "notification_subscribe", {});
          showToast("Notifications on — new deals will reach you first.");
          renderBellControl();
          return true;
        }).catch(function () {
          showToast("Could not turn on notifications. Please try again.");
          return false;
        });
      });
    }
    /* ---- Bell sheet: live notifications + enable/disable control ---- */
    function renderBellControl() {
      var sheet = document.querySelector("#notifSheet .sheet");
      if (!sheet) return;
      var old = document.getElementById("notifControl");
      if (old) old.remove();
      var box = document.createElement("div");
      box.id = "notifControl";
      box.style.cssText = "display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#fff4ea,#ffe9f4);border:1px solid #ffd9bd;border-radius:16px;padding:13px 14px;margin:4px 0 8px";
      var on = supported && Notification.permission === "granted";
      var label = !supported ? "Push notifications need a supported browser (on iPhone, add OurShop to your Home Screen first)."
        : on ? "Deal alerts are ON for this device."
        : Notification.permission === "denied" ? "Notifications are blocked in your browser settings for OurShop."
        : "Turn on deal alerts — one short message when new products or price drops arrive.";
      box.innerHTML = '<span style="flex:1;font-size:.88rem;font-weight:700;line-height:1.4">' + esc(label) + "</span>" +
        (supported && Notification.permission !== "denied"
          ? '<button id="notifToggle" style="min-height:44px;padding:0 18px;border:0;border-radius:999px;background:linear-gradient(135deg,#065f2a,#22c55e);color:#fff;font-weight:800;cursor:pointer">' + (on ? "Turn off" : "Enable") + "</button>"
          : "");
      var head = sheet.querySelector(".sheet-head");
      if (head && head.nextSibling) sheet.insertBefore(box, head.nextSibling); else sheet.appendChild(box);
      var btn = document.getElementById("notifToggle");
      if (btn) btn.addEventListener("click", function () {
        if (Notification.permission === "granted") {
          unsubscribe().then(function () {
            try { localStorage.removeItem("ourshop-notif-on"); } catch (e) {}
            showToast("Notifications turned off for this device.");
            renderBellControl();
          });
        } else { enableNotifications(); }
      });
    }
    function cleanStaticNotifs() {
      /* Remove old hardcoded sample notifications baked into page HTML;
         only real notifications from site_notifications are shown. */
      var sheet = document.querySelector("#notifSheet .sheet");
      if (!sheet) return;
      sheet.querySelectorAll(".notif").forEach(function (el) {
        if (!el.closest("#liveNotifs")) el.remove();
      });
    }
    function notifPhoto(u) {
      if (!u || typeof u !== "string") return "";
      var ok = /^https:\/\/(ourshop\.pages\.dev|i\.pinimg\.com|ae-pic-a1\.aliexpress-media\.com|ae01\.alicdn\.com)\//.test(u);
      if (!ok) return "";
      return u.replace(/_\d+x\d+q\d+\.jpg_\.avif$/, "_350x350q75.jpg").replace(/\.avif$/, ".jpg");
    }
    function loadSiteNotifications() {
      cleanStaticNotifs();
      fetch(SB_URL + "/rest/v1/site_notifications?select=title,body,url,image,created_at&order=created_at.desc&limit=5", {
        headers: { "apikey": SB_ANON, "Authorization": "Bearer " + SB_ANON }
      }).then(function (r) { return r.ok ? r.json() : []; }).then(function (rows) {
        if (!rows || !rows.length) {
          var sh = document.querySelector("#notifSheet .sheet");
          var oldE = document.getElementById("liveNotifs"); if (oldE) oldE.remove();
          if (sh) {
            var empty = document.createElement("div");
            empty.id = "liveNotifs";
            empty.innerHTML = '<p style="margin:6px 2px;color:#777;font-size:.9rem">No notifications yet. New deals will appear here.</p>';
            var ctl = document.getElementById("notifControl");
            if (ctl && ctl.nextSibling) sh.insertBefore(empty, ctl.nextSibling); else sh.appendChild(empty);
          }
          return;
        }
        var sheet = document.querySelector("#notifSheet .sheet");
        if (!sheet) return;
        var oldWrap = document.getElementById("liveNotifs");
        if (oldWrap) oldWrap.remove();
        var seenKey = {}, deduped = [];
        rows.forEach(function (n) { var k = n.title + "|" + n.body; if (!seenKey[k]) { seenKey[k] = 1; deduped.push(n); } });
        rows = deduped;
        var wrap = document.createElement("div");
        wrap.id = "liveNotifs";
        wrap.innerHTML = rows.map(function (n) {
          var when = new Date(n.created_at).toLocaleDateString(undefined, { day: "numeric", month: "short" });
          var photo = notifPhoto(n.image);
          var thumb = photo
            ? '<img src="' + esc(photo) + '" alt="" loading="lazy" style="width:58px;height:58px;flex:0 0 58px;border-radius:14px;object-fit:cover;background:#f3eefc">'
            : '<span class="ic" style="background:linear-gradient(135deg,#065f2a,#22c55e)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span>';
          return '<a class="notif" href="' + esc(n.url || "/") + '" style="text-decoration:none;color:inherit">' + thumb +
            "<span><b>" + esc(n.title) + ' <small style="color:#999;font-weight:600">' + esc(when) + "</small></b><p>" + esc(n.body) + "</p></span></a>";
        }).join("");
        var control = document.getElementById("notifControl");
        if (control && control.nextSibling) sheet.insertBefore(wrap, control.nextSibling);
        else sheet.appendChild(wrap);
        var dot = document.getElementById("bellDot");
        var seen = null; try { seen = localStorage.getItem("ourshop-notif-seen"); } catch (e) {}
        if (dot && seen !== rows[0].created_at) { dot.textContent = String(rows.length); dot.hidden = false; }
        var bell = document.getElementById("bellBtn");
        if (bell) bell.addEventListener("click", function () {
          try { localStorage.setItem("ourshop-notif-seen", rows[0].created_at); } catch (e) {}
        });
      }).catch(function () {});
    }
    /* ---- Soft professional prompt (never nags) ---- */
    function maybePrompt() {
      if (!supported || Notification.permission !== "default" || !consentOk()) return;
      var until = 0;
      try { until = Number(localStorage.getItem("ourshop-notif-prompt") || 0); } catch (e) {}
      if (Date.now() < until) return;
      if (document.getElementById("notifPrompt")) return;
      var card = document.createElement("div");
      card.id = "notifPrompt";
      card.setAttribute("role", "region");
      card.setAttribute("aria-label", "Enable notifications");
      card.style.cssText = "position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:59;background:#1d1430;color:#fff;border-radius:18px;padding:16px;box-shadow:0 14px 36px rgba(0,0,0,.4);max-width:520px;margin:0 auto";
      card.innerHTML =
        '<div style="display:flex;gap:12px;align-items:flex-start">' +
        '<span style="flex:0 0 auto;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(135deg,#065f2a,#22c55e)"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span>' +
        '<span style="flex:1"><b style="display:block;font-size:1rem">Never miss a deal</b>' +
        '<span style="display:block;margin-top:3px;font-size:.88rem;line-height:1.45;color:#e8e2f5">One short notification when new products and price drops arrive. No spam, turn off anytime.</span></span></div>' +
        '<div style="display:flex;gap:10px;margin-top:14px">' +
        '<button id="notifEnable" style="flex:1;min-height:46px;border:0;border-radius:999px;background:linear-gradient(135deg,#065f2a,#22c55e);color:#fff;font-weight:800;cursor:pointer">Enable notifications</button>' +
        '<button id="notifLater" style="flex:1;min-height:46px;border:1px solid #ffffff66;border-radius:999px;background:transparent;color:#fff;font-weight:800;cursor:pointer">Not now</button></div>';
      document.body.appendChild(card);
      document.getElementById("notifEnable").addEventListener("click", function () {
        card.remove(); enableNotifications();
      });
      document.getElementById("notifLater").addEventListener("click", function () {
        try { localStorage.setItem("ourshop-notif-prompt", String(Date.now() + 14 * 864e5)); } catch (e) {}
        card.remove();
      });
    }
    function init() {
      renderBellControl();
      loadSiteNotifications();
      var bell = document.getElementById("bellBtn");
      if (bell) bell.addEventListener("click", function () { renderBellControl(); loadSiteNotifications(); });
      if (supported) {
        navigator.serviceWorker.register("/sw.js").catch(function () {});
        if (Notification.permission === "granted") subscribe().catch(function () {});
      }
      setTimeout(maybePrompt, 8000);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  })();

/* New green shopping-bag icon (Majid, 26 Dec 2026): swap header logo +
   favicon on every page, incl. prerendered pages with the old embedded
   logo, until the next prerender makes it permanent in the shell. */
(function(){try{var u="/assets/logo.png?v=20261226e";
document.querySelectorAll(".logo-badge img").forEach(function(i){i.src=u;});
var f=document.querySelector('link[rel="icon"]');if(f){f.href="/assets/favicon.png?v=20261226e";f.type="image/png";}
}catch(e){}})();

/* Header brand (Majid, 26 Dec 2026): Our white, Shop bright green (only S capital) on every
   page, incl. prerendered pages, until prerender shell carries it. */
(function(){try{document.querySelectorAll(".logo-name").forEach(function(n){
n.innerHTML='Our<span class="logo-shop">Shop</span>';});
}catch(e){}})();

/* Bottom nav outline icons copied from Majid HTML (27 Dec 2026):
   outline idle, filled active, green theme; Share in place of Profile. */
(function(){try{
var O=' fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
var F=' fill="currentColor" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
var I={
home:'<path d="M3 10.8c0-.7.3-1.3.8-1.7l6.7-5.7a2.3 2.3 0 0 1 3 0l6.7 5.7c.5.4.8 1 .8 1.7V19a2 2 0 0 1-2 2h-3.5v-4.5a3.5 3.5 0 0 0-7 0V21H5a2 2 0 0 1-2-2z"/>',
categories:'<rect x="3.5" y="3.5" width="7" height="7" rx="2" stroke-width="1.75"/><rect x="13.5" y="3.5" width="7" height="7" rx="2" stroke-width="1.75"/><rect x="3.5" y="13.5" width="7" height="7" rx="2" stroke-width="1.75"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" stroke-width="1.75"/>',
deals:'<path d="M12 3.6A3.55 3.55 0 0 1 17.94 6.06A3.55 3.55 0 0 1 20.4 12A3.55 3.55 0 0 1 17.94 17.94A3.55 3.55 0 0 1 12 20.4A3.55 3.55 0 0 1 6.06 17.94A3.55 3.55 0 0 1 3.6 12A3.55 3.55 0 0 1 6.06 6.06A3.55 3.55 0 0 1 12 3.6z"/><path class="pct" d="M9.2 14.8l5.6-5.6M9.4 9.4h.01M14.6 14.6h.01"/>',
wishlist:'<path d="M19.5 12.6L12 20l-7.5-7.4A5 5 0 1 1 12 6.2a5 5 0 1 1 7.5 6.4z"/>',
share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'};
function svg(n){return '<svg class="i-o" width="21" height="21" viewBox="0 0 24 24"'+O+' aria-hidden="true">'+I[n]+'</svg><svg class="i-f" width="21" height="21" viewBox="0 0 24 24"'+F+' aria-hidden="true">'+I[n]+'</svg>';}
[['nav-home','home'],['nav-categories','categories'],['nav-deals','deals'],['nav-wishlist','wishlist'],['nav-share','share']].forEach(function(p){
var b=document.getElementById(p[0]);if(!b)return;var old=b.querySelector('svg');if(old)old.remove();
b.insertAdjacentHTML('afterbegin',svg(p[1]));});
}catch(e){}})();

/* Header search/bell filled-on-click state (Majid, 27 Dec 2026) */
(function(){try{var b=document.getElementById("bellBtn");if(b)b.addEventListener("click",function(){b.classList.toggle("hdr-on");});}catch(e){}})();

/* Professional back arrow (Majid, 27 Dec 2026): replace chevron-only
   icon with a true arrow (shaft from the middle + arrow head) on every
   back button, incl. prerendered pages. */
(function(){try{
var arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4.5"/><path d="m10.5 18-6-6 6-6"/></svg>';
document.querySelectorAll(".back-btn").forEach(function(b){b.innerHTML=arrow;});
}catch(e){}})();
