const { analyzeConversationText } = require('./src/services/ollamaService');
require('dotenv').config();

async function testIntegration() {
  console.log("🚀 Testing Ollama Integration...");
  const text = "Hi, I am interested in your premium plan but I think the price is a bit high. Can you offer a discount?";
  const context = { name: "John Doe", industry: "Tech", budget: "Medium", stage: "lead" };

  try {
    const result = await analyzeConversationText(text, context);
    console.log("✅ Analysis Result:");
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("❌ Test Failed:", error.message);
  }
}

testIntegration();
