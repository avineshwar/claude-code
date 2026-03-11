async function testSSL() {
  try {
    const response = await fetch("https://google.com");
    console.log("Status:", response.status);
    console.log("SSL verification succeeded.");
  } catch (error) {
    console.error("SSL verification failed:");
    console.error(error);
  }
}

testSSL();
