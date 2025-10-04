
    const form = document.getElementById('applicationForm');
    const responseMessage = document.getElementById('responseMessage');

    // The loading screen fades out automatically via CSS animation after a brief delay

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      responseMessage.innerHTML = "<p class='loading'>Loading...</p>"; // Show loading during submission

      const formData = new FormData(form);

      try {
        // Replace with your n8n webhook URL
        const webhookUrl = "https://n8n.srv1034308.hstgr.cloud/webhook/form";

        const res = await fetch(webhookUrl, {
          method: "POST",
          body: formData
        });

        if (res.ok) {
          responseMessage.innerHTML = "<p class='success'>✅ Form submitted successfully!</p>";
          form.reset();
        } else {
          responseMessage.innerHTML = "<p class='error'>❌ Failed to submit. Try again.</p>";
        }
      } catch (err) {
        responseMessage.innerHTML = "<p class='error'>⚠️ Error: " + err.message + "</p>";
      }
    });
