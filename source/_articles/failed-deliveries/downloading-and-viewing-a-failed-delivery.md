---
extends: _layouts.article
ogtype: article
image: https://addy.io/assets/img/help/failed-deliveries/download-failed-delivery.png
section: content
title: Previewing and downloading a failed delivery
date: 2027-01-02
description: How to preview a failed delivery safely on addy.io, or download it. See the error message and the original email so you can fix the issue and resend.
helpCategories: [failed-deliveries]
order: 2
---

When addy.io records a [failed delivery](/help/what-is-a-failed-delivery-and-why-do-they-occur/), you can open it in your account to see why it failed and, in many cases, read the stored message. Not every failure is stored (for example, **inbound rejections** are not). This article explains how to find, preview, and download failed deliveries.

<h2 id="where-to-find-failed-deliveries">Where to find failed deliveries</h2>

1. [Log in](https://app.addy.io) and go to **Failed Deliveries** in the navigation bar.
2. Review the list. Each entry shows the date, the type of failure, the [alias](/help/what-are-the-different-kinds-of-aliases/), the sender and the reason it failed. If the email was going to a different address, such as your recipient, that address is shown under the alias.

<h2 id="preview-a-failed-delivery">Preview a failed delivery</h2>

Previewing lets you read a stored email in your browser without downloading it, which is the safest way to check a quarantined one.

1. Find the entry you want to read.
2. Click **Preview**.

The preview shows:

- **Alias** - Your alias that the email was sent to, or sent from if it was a reply or a new email from you.
- **From, To, Subject and Date** - These come from the email itself, so a scammer can write anything in them. **To** can show an address that is not yours, which usually means that the sender used BCC to send the same email to many people.
- **Reply-To** - Only shown when replies would go to a different domain than the one in **From**. Many newsletters and online shops do this, but so do scammers, so be careful if the email asks you to reply.
- **A failed sender check** - A warning that the email failed DMARC, the check that it was really sent by the domain in **From**. Forwarded emails and mailing lists can fail it too. An email without this warning can still be a scam, because scammers can pass the check for a domain of their own.
- **Links in this email go to** - Every domain that the email links to. The wording of a link can say one thing while the link goes somewhere else, so check this list first. It can include domains that the email only uses for its design, such as `fonts.googleapis.com` for a font.
- **The text of the email** - In formatted emails, the domain each link goes to is shown after it in [brackets]. A sender can type brackets too, so always compare them with the list.
- **Attachments** - The name, type and approximate size of each one. They cannot be opened from the preview.

Only text is shown. Images are not loaded, links cannot be clicked and nothing in the email can run, so the sender is not told that you opened it.

A domain that starts with `xn--`, or has `xn--` after a dot, contains letters outside the standard English alphabet. Scammers use these to imitate a name you know, so be careful if you did not expect one.

The text of an email encrypted with PGP cannot be shown, as only you have the key to read it. Download the email and open it with your private key instead. A very long email is cut short, and you can download it to read the rest.

<h2 id="download-a-failed-delivery">Download a failed delivery</h2>

Download the email if you need the original, for example to open an attachment from a sender you trust.

1. Find the entry you want to download.
2. Open the **More actions** menu (**⋮**) at the end of its row and click **Download** (as shown below) to save the raw message or report as an `.eml` file.
3. If the entry is **inbound quarantined**, preview it first and read any warning carefully before opening the file. The message may contain malicious links or attachments.

<div class="flex justify-center my-8">
  <img class="shadow max-w-full h-auto" src="/assets/img/help/failed-deliveries/download-failed-delivery.png" alt="Download a failed delivery in addy.io" title="Downloading a failed delivery">
</div>

If you cannot preview or download **inbound quarantined** or **outbound bounce** entries, enable **Store Failed Deliveries** under **Settings** > **General** at [app.addy.io/settings](https://app.addy.io/settings). Only emails that fail after you turn it on are stored, and they are deleted after 7 days.

To find out what an error means, paste it into the [SMTP error code lookup](/smtp-errors/). You can also open a downloaded `.eml` file in the [email header analyser](/tools/email-header-analyser/) to see the route the message took and its SPF, DKIM and DMARC results. Both tools run in your browser, so nothing is uploaded.

After you fix the underlying issue (for example an invalid [recipient](/help/adding-a-recipient/) or full mailbox), you can [resend the failed delivery](/help/resending-a-failed-delivery/).
