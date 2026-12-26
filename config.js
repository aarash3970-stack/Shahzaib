/* =========================
   EDITABLE WEBSITE SETTINGS
   Change links, phone, email,
   profile image and content here.
   ========================= */

const SITE_CONFIG = {
  name: "Shahzaib",
  phone: "0300-0943970",
  whatsapp: "923000943970",
  email: "Urdu805@gmail.com",
  profileImage: "assets/profile.jpg",

  // Supabase public browser configuration.
  // Use the Publishable key here, NEVER a secret/service_role key.
  supabase: {
    url: "https://vfygzjkjflzwvdiyhwzg.supabase.co",
    publishableKey: "sb_publishable_XzNOu79HGg0V1RtErTq_eg_HJYhTWLA",
    table: "inquiries"
  },

  socials: {
    YouTube: "https://www.youtube.com/@Aarash-h5s",
    Facebook: "https://www.facebook.com/shahzaibve",
    Instagram: "https://www.instagram.com/m_shahzaib01",
    TikTok: "https://www.tiktok.com/@shahzaib_805_",
    LinkedIn: "https://www.linkedin.com/in/m-shahzaib-564263326/"
  }
};

const SERVICES = [
  ["✦","YouTube Editing","Professional long-form editing with engaging pacing, transitions and storytelling that keeps viewers watching."],
  ["◉","Podcast Editing","Crystal-clear audio editing, noise removal, intro/outro design and visual enhancements."],
  ["▶","Short Form Content","Scroll-stopping Reels, Shorts and TikTok videos optimized for engagement."],
  ["▣","Commercial Ads","High-converting video advertisements for social media and digital campaigns."],
  ["✧","Motion Graphics","Custom titles, lower thirds, intros, transitions and infographic animations."],
  ["◈","Color Grading","Professional cinematic color correction and grading."],
  ["♡","Wedding Videos","Romantic cinematic wedding films with emotional storytelling."],
  ["▤","Corporate Videos","Professional business presentations and brand videos."],
  ["◆","Thumbnail Design","High-converting YouTube thumbnails designed to earn clicks."],
  ["⌁","Audio Cleanup","Noise reduction, sound enhancement and professional mixing."],
  ["CC","Subtitles & Captions","Accurate subtitles and animated captions for social content."],
  ["⌂","Property Advertisement Models","Professional female models for property video ads, real estate promotions, luxury apartment showcases, housing society marketing and commercial property promotions."],
  ["◎","Influencer & Vlog Promotions","Promote your business through high-performing social media creators and vloggers — Facebook, YouTube, Instagram and TikTok campaigns with professional sponsored content."]
];

const PORTFOLIO = [
  ["Podcast Editing","https://youtu.be/EHZCl4Gzdog"],
  ["Frame Making","https://www.facebook.com/share/v/19acxa4M2h/"],
  ["Sample 1","https://youtu.be/SxA39jqA4W8"],
  ["Sample 2","https://youtu.be/HbEbY7rTvLE"],
  ["Award Receiving","https://youtu.be/EApf0IgRWyY"],
  ["Sample 4","https://youtu.be/BUZlhCfhZqU"],
  ["Sample 5","https://youtu.be/FS9Eel_HQMM"],
  ["Sample 6","https://youtu.be/9iF81rIMH5s"],
  ["Short 1","https://youtube.com/shorts/frnh0-k1oD4"],
  ["Short 2","https://youtube.com/shorts/cyZfvreE8YM"],
  ["Editing Awards","https://youtu.be/wCWYmVwLEec"]
];

const PRICING = [
  ["Basic","$49",["Up to 10 Minutes","Basic Cuts & Transitions","Background Music","Color Correction","2 Revisions","Delivery: 3–5 Days"]],
  ["Standard","$99",["Up to 20 Minutes","Advanced Transitions","Effects","Color Grading","Sound Design","3 Revisions","Delivery: 2–4 Days"]],
  ["Premium","$199",["Up to 40 Minutes","Cinematic Editing","Custom Motion Graphics","Advanced Color Grading","Thumbnail Included","Professional Sound Design & Mixing","5 Revisions","Priority Quality"]],
  ["Custom Plan","Custom",["Unlimited Video Length","Dedicated Editor","Custom Workflow","Priority Delivery","Brand Guidelines","Monthly Content Packages","24/7 Support","Bulk Discounts","Flexible Plans"]]
];
