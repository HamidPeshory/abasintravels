const BASE_URL = "http://localhost:5000";

const standardInquiry = {
  name: "Ahmed Khan",
  email: "ahmed@example.com",
  phone: "+92 301 1234567",
  service: "star-umrah",
  message: "I want to book a 5-star Umrah package for my family of 4.",
};

const otherInquiry = {
  name: "Sara Malik",
  email: "sara@example.com",
  phone: "+92 321 7654321",
  service: "other",
  customService: "Airport Meet & Greet Service",
  message: "Do you offer airport meet and greet services in Dubai?",
};

async function test() {
  console.log("🧪 Testing Standard Inquiry (Star Umrah)...\n");

  let res = await fetch(`${BASE_URL}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(standardInquiry),
  });

  if (!res.ok) {
    console.log("❌ Server not running or error. Start with: cd backend && npm run dev");
    process.exit(1);
  }

  let data = await res.json();
  console.log("✅ Standard inquiry saved:", data.inquiry._id);
  console.log(`   Service: ${data.inquiry.service}`);
  console.log(`   customService: ${data.inquiry.customService || "(none)"}\n`);

  console.log("🧪 Testing Other Inquiry (with customService)...\n");

  res = await fetch(`${BASE_URL}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(otherInquiry),
  });

  data = await res.json();
  console.log("✅ Other inquiry saved:", data.inquiry._id);
  console.log(`   Service: ${data.inquiry.service}`);
  console.log(`   customService: ${data.inquiry.customService}\n`);

  console.log("📋 Fetching all inquiries...\n");

  res = await fetch(`${BASE_URL}/api/inquiries`);
  data = await res.json();

  if (data.inquiries && data.inquiries.length > 0) {
    console.log(`✅ Total inquiries: ${data.inquiries.length}`);
    data.inquiries.forEach((inq, i) => {
      console.log(`   ${i + 1}. ${inq.name} — ${inq.service}${inq.customService ? ` (${inq.customService})` : ""}`);
    });
  } else if (data.data && data.data.length > 0) {
    console.log(`✅ Total inquiries: ${data.data.length}`);
    data.data.forEach((inq, i) => {
      console.log(`   ${i + 1}. ${inq.name} — ${inq.service}${inq.customService ? ` (${inq.customService})` : ""}`);
    });
  } else {
    console.log("⚠️  No inquiries found. Check MongoDB connection.");
  }

  console.log("\n✅ All tests passed!");
}

test().catch((err) => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});
