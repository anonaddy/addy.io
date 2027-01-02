---
title: "Frequently Asked Questions - FAQ"
description: Frequently asked questions. This page answers the most commonly asked questions about addy.io.
extends: _layouts.master
section: body
---

<h1 class="w-full text-center">FAQ</h1>
<div class="w-full mt-4 mb-12">
  <div class="h-1 mx-auto gradient w-64 opacity-25 my-0 py-0 rounded-t"></div>
</div>

For step-by-step guides, see the [Help Centre](/help/).

<h3 class="faq-category">About addy.io</h3>

- [Why is it called addy.io?](#why-is-it-called-addy-io)
- [Why did you make this site?](#why-did-you-make-this-site)
- [Why should I use addy.io?](#why-should-i-use-addy-io)
- [Why should I use this instead of a similar service?](#why-should-i-use-this-instead-of-a-similar-service)
- [Who's behind addy.io?](#whos-behind-addy-io)

<h3 class="faq-category">Domains</h3>

- [Can I use my own domain?](#can-i-use-my-own-domain)
- [Can I add a domain and also use it as a recipient?](#can-i-add-a-domain-and-also-use-it-as-a-recipient)
- [Can I add a domain if I'm already using it for email somewhere else?](#can-i-add-a-domain-if-im-already-using-it-for-email-somewhere-else)
- [What do you use to do DNS lookups on domain names?](#what-do-you-use-to-do-dns-lookups-on-domain-names)

<h3 class="faq-category">Aliases</h3>

- [What if I don't want anyone to link ownership of my aliases together?](#what-if-i-dont-want-anyone-to-link-ownership-of-my-aliases-together)
- [An alias has appeared in my account that I didn't create, how?](#an-alias-has-appeared-in-my-account-that-i-didnt-create-how)
- [What is the maximum number of recipients I can add to an alias?](#what-is-the-maximum-number-of-recipients-i-can-add-to-an-alias)
- [I'm trying to reply/send from an alias but the email keeps coming back to me, what's wrong?](#im-trying-to-reply-send-from-an-alias-but-the-email-keeps-coming-back-to-me-whats-wrong)
- [I'm trying to reply/send from an alias but it is rejected, what's wrong?](#im-trying-to-reply-send-from-an-alias-but-it-is-rejected-whats-wrong)
- [I've been forwarded an email with a red warning banner saying it may have been spoofed, what does it mean?](#ive-been-forwarded-an-email-with-a-red-warning-banner-saying-it-may-have-been-spoofed-what-does-it-mean)
- [Does addy.io strip out the banner information when I reply to an email?](#does-addy-io-strip-out-the-banner-information-when-i-reply-to-an-email)
- [Will people see my real email if I reply to a forwarded one?](#will-people-see-my-real-email-if-i-reply-to-a-forwarded-one)
- [Can emails have attachments?](#can-emails-have-attachments)
- [What is the max email size limit?](#what-is-the-max-email-size-limit)
- [Do you provide SMTP credentials for aliases?](#do-you-provide-smtp-credentials-for-aliases)

<h3 class="faq-category">Encryption</h3>

- [Do you store emails?](#do-you-store-emails)
- [Are attachments encrypted too?](#are-attachments-encrypted-too)
- [Are forwarded emails signed when encryption is enabled?](#are-forwarded-emails-signed-when-encryption-is-enabled)
- [Is my public GPG/OpenPGP key removed when I reply/send from an alias?](#is-my-public-gpgopenpgp-key-removed-when-i-reply-send-from-an-alias)

<h3 class="faq-category">Recipients & delivery</h3>

- [Does this work with any email provider?](#does-this-work-with-any-email-provider)
- [I'm not receiving any emails, what's wrong?](#im-not-receiving-any-emails-whats-wrong)
- [My alias is active but some sender's emails aren't arriving, what's wrong?](#my-alias-is-active-but-some-senders-emails-arent-arriving-whats-wrong)

<h3 class="faq-category">Subscriptions</h3>

- [Why are some features paid only?](#why-are-some-features-paid-only)
- [What happens if I have a subscription but then cancel it?](#what-happens-if-i-have-a-subscription-but-then-cancel-it)
- [If I subscribe will Stripe see my real email address?](#if-i-subscribe-will-stripe-see-my-real-email-address)
- [Do you offer student discount?](#do-you-offer-student-discount)
- [Do you offer Duo or Family plans?](#do-you-offer-duo-or-family-plans)
- [Do you offer business or enterprise plans?](#do-you-offer-business-or-enterprise-plans)
- [Can I use addy.io to hide my customers' email addresses from each other?](#can-i-use-addy-io-to-hide-my-customers-email-addresses-from-each-other)

<h3 class="faq-category">Plans & limits</h3>

- [Is there a limit to how many emails I can forward?](#is-there-a-limit-to-how-many-emails-i-can-forward)
- [Is there a limit to how many aliases I can create per hour?](#is-there-a-limit-to-how-many-aliases-i-can-create-per-hour)
- [How is my bandwidth calculated?](#how-is-my-bandwidth-calculated)
- [How many emails can I receive before I go over my bandwidth limit?](#how-many-emails-can-i-receive-before-i-go-over-my-bandwidth-limit)
- [What happens if I go over my bandwidth limit in a given month?](#what-happens-if-i-go-over-my-bandwidth-limit-in-a-given-month)

<h3 class="faq-category">Apps & extensions</h3>

- [Is there a browser extension?](#is-there-a-browser-extension)
- [Is there an Android app?](#is-there-an-android-app)
- [Is there an iOS app?](#is-there-an-ios-app)
- [Is there a Raycast extension?](#is-there-a-raycast-extension)

<h3 class="faq-category">Acceptable use</h3>

- [Can I mark emails forwarded to me by addy.io as spam?](#can-i-mark-emails-forwarded-to-me-by-addy-io-as-spam)
- [Can I use aliases to create multiple accounts on other websites and services?](#can-i-use-aliases-to-create-multiple-accounts-on-other-websites-and-services)
- [Can I have multiple Free accounts?](#can-i-have-multiple-free-accounts)
- [How do you prevent spammers?](#how-do-you-prevent-spammers)

<h3 class="faq-category">Privacy & trust</h3>

- [Does addy.io block tracking pixels?](#does-addy-io-block-tracking-pixels)
- [Where is the server located?](#where-is-the-server-located)
- [What if I don't trust you?](#what-if-i-dont-trust-you)
- [How do I know this site won't disappear next month?](#how-do-i-know-this-site-wont-disappear-next-month)
- [What happens to addy.io if you die?](#what-happens-to-addy-io-if-you-die)
- [Is the application tested?](#is-the-appliction-tested)
- [How do I host this myself?](#how-do-i-host-this-myself)

<h3 class="faq-category">Contact</h3>

- [I couldn't find an answer to my question, how can I contact you?](#i-couldnt-find-an-answer-to-my-question-how-can-i-contact-you)

<h3 class="faq-category">About addy.io</h3>

## Why is it called addy.io? {#why-is-it-called-addy-io}

Addy is short for "Address". The word "Addy" is internet slang for an email address, e.g.

> "My addy is being spammed. I should've kept it private."

## Why did you make this site? {#why-did-you-make-this-site}

I made this service after trying a few other options that do a similar thing. I was really interested in how they worked and loved the thought of protecting my real email addresses from spam.

I also wanted to address some issues with other services such as:

* Proprietary closed source code
* Adverts, analytics and trackers used on the sites
* No option to encrypt emails using a GPG/OpenPGP key
* No option for multiple recipients

I made the code open-source to show everyone what was going on behind the scenes and to allow others to help improve the application.

I use this service myself for the vast majority of sites I'm signed up to.

## Why should I use addy.io? {#why-should-i-use-addy-io}

There are a number of reasons you should consider using this service:

* Protect your real email address from spam by simply deactivating/deleting aliases that receive unsolicited emails
* Identify who has sold your data by using a different email address for every site
* Protect your identity in the event of a data breach by making it difficult for hackers to cross-reference your accounts
* Prevent inbox snooping by encrypting all inbound emails using GPG/OpenPGP encryption
* Update where emails are forwarded without having to go through and change your email address for each site individually
* Reply to forwarded emails anonymously without revealing your true email address

## Why should I use this instead of a similar service? {#why-should-i-use-this-instead-of-a-similar-service}

Here are a few reasons I can think of:

* Bring your own GPG/OpenPGP key to encrypt your forwarded emails (and the option to replace subjects)
* No adverts
* No analytics or trackers (just server access logs)
* No third party content
* Open-source application code
* No limitation on the number of aliases that can be created
* Generous monthly bandwidth
* Multiple domains to choose for aliases (currently anonaddy.com, anonaddy.me and other premium domains for paid plan users)
* Ability to generate random character, random word, random noun, random male/female name aliases at shared domains
* Ability to add additional usernames to compartmentalise aliases
* Preview and download failed deliveries
* Rules for custom email flows
* New features added regularly

## Who's behind addy.io? {#whos-behind-addy-io}

My name is Will Browning, I'm a web developer from the UK and an advocate for online privacy and open-source software. You can find me on [X](https://x.com/willbrowningme) although I don't post that much!

<h3 class="faq-category">Domains</h3>

## Can I use my own domain? {#can-i-use-my-own-domain}

Yes you can use your own domain name so you can also have *@example.com as your aliases. To do so you simply need to add a TXT record to verify your ownership of the domain. Then you will need to add an MX record to your domain so that our server can handle incoming emails. You can then add a few other records to enable sending from your domain too.

## Can I add a domain and also use it as a recipient? {#can-i-add-a-domain-and-also-use-it-as-a-recipient}

No, you cannot use the same domain as a custom domain and also for a recipient on addy.io.

e.g if you add "example.com" as a custom domain, you cannot then add "xyz@example.com" as a recipient. This is because a domain cannot direct email to multiple locations simultaneously using MX records. So your email would arrive for "example.com" and then attempt to be forwarded to "xyz@example.com" which would create a loop.

You can instead use a subdomain for your custom domain, e.g. "mail.example.com" instead of "example.com", this would allow you to create *@mail.example.com for your aliases. More details can be found [here](/help/adding-a-custom-domain/).

## Can I add a domain if I'm already using it for email somewhere else?  {#can-i-add-a-domain-if-im-already-using-it-for-email-somewhere-else}

If you have a custom domain say **example.com** and you are already using it for email somewhere else e.g. ProtonMail or Namecheap then you cannot also use it simultaneously with addy.io.

This is because emails cannot be handled by multiple different mail servers at the same time, even if they have the same priority MX records. It can only be delivered to one mail server at a time which will typically be the MX record with the smallest number since this has the highest priority.

You can either:

- Migrate your domain to addy.io by removing the current provider's MX records and adding addy.io's.
- Or, if you would like to keep using your domain with your current email provider then I would recommend instead adding a subdomain of it to addy.io such as **mail.example.com**.

Using a subdomain will not interfere with your current email setup and you'll be able to create aliases ***@mail.example.com** through addy.io.

## What do you use to do DNS lookups on domain names? {#what-do-you-use-to-do-dns-lookups-on-domain-names}

The server is running a local DNS caching server to improve the speed of queries.

<h3 class="faq-category">Aliases</h3>

## What if I don't want anyone to link ownership of my aliases together? {#what-if-i-dont-want-anyone-to-link-ownership-of-my-aliases-together}

If you're concerned that your aliases are all linked by your username e.g. @johndoe.anonaddy.com, then you have a couple of options:

1. You can generate random character or random word aliases instead, these are all under a shared domain and cannot be linked to a user.
2. You can add additional usernames and separate your aliases under each of them. e.g. you could have one username for personal stuff, another for work, another for hobbies etc.

## An alias has appeared in my account that I didn't create, how? {#an-alias-has-appeared-in-my-account-that-i-didnt-create-how}

By default your custom domains and username subdomains (e.g. @johndoe.anonddy.com) have catch-all enabled. This means that they will automatically create any alias the first time an email is sent to it, for example the alias `does-not-exist@johndoe.anonaddy.com` would be automatically created and show up in your account if the username `johndoe` had catch-all enabled.

Spammers and bots often try random email addresses such as `contact@example.com` or `admin@example.com` etc. which would be created automatically if your custom domain has catch-all enabled. It does not mean that your account has been compromised if you see an alias that you do not recognise in your account.

If you do not want aliases to be automatically created in this way you can disable catch-all for your custom domain or username. You can also set a regular expression pattern for your custom domain or username that will only create aliases automatically if it is matched.

## What is the maximum number of recipients I can add to an alias? {#what-is-the-maximum-number-of-recipients-i-can-add-to-an-alias}

The limit is currently set to 10 which should suffice in the vast majority of situations.

## I'm trying to reply/send from an alias but the email keeps coming back to me, what's wrong? {#im-trying-to-reply-send-from-an-alias-but-the-email-keeps-coming-back-to-me-whats-wrong}

If you are trying to reply or send from an alias but the email keeps coming back to yourself then it is most likely because you are sending the message from an email address that **is not listed as a verified recipient** on your addy.io account.

If you try to reply or send from an alias using an unverified email address then the message will simply be forwarded to you as it would be if it was sent by any other sender.

Please double check that you are indeed sending from a verified recipient email address by inspecting your sent items to see which address it was actually sent from.

## I'm trying to reply/send from an alias but it is rejected, what's wrong? {#im-trying-to-reply-send-from-an-alias-but-it-is-rejected-whats-wrong}

If you see the rejection message `550 5.1.1 Recipient address rejected: Address does not exist` then this means that the alias has either been deleted or does not yet exist (and you do not have catch-all enabled), you must restore (or create) it before you can send/reply from it.

If you receive an email notification with the subject "Attempted reply/send from alias has failed" then it is usually because you have a verified recipient that is using your own domain which does not have a DMARC policy.

> Note: This is referring to **your verified recipient address** on your addy.io account **and not** any of your custom domains or the email address that you are replying / sending to

When replying or sending from an alias, **additional checks** are carried out to ensure it is not a spoofed email. Your addy.io recipient's email domain must pass DMARC checks in order to protect against spoofed emails and to make sure that the reply/send from attempt definitely came from your recipient.

For example if the verified recipient on your addy.io account is `hello@example.com` and you get this email notification then it is because the domain "example.com" does not have a DMARC policy in place.

To resolve this you simply need to add a DMARC record, for example:

**Type**: TXT<br>
**Host**: _dmarc<br>
**Value**: "v=DMARC1; p=quarantine; adkim=s"

You should also have SPF and DKIM records in place.

To learn more about DMARC please see this site - [https://dmarc.org/](https://dmarc.org/).

If your addy.io recipient is with a popular mail service provider for example: Gmail, Outlook, Tutanota, Mailbox.org, ProtonMail etc. then they will already have a DMARC policy in place so you do not need to take any action.

## I've been forwarded an email with a red warning banner saying it may have been spoofed, what does it mean? {#ive-been-forwarded-an-email-with-a-red-warning-banner-saying-it-may-have-been-spoofed-what-does-it-mean}

If an incoming email looks like spam (for example, because it has failed its [DMARC](https://dmarc.org/overview/) check) then a red warning banner is added by addy.io before forwarding the message on to you. This warning banner is added in order to help protect you from any potential phishing attempts, for example someone pretending to be your bank.

Most of the time this is nothing to worry about and is just because the sender has not correctly configured their DNS records.

To see why this banner was added you can view the headers of the received email and look for the header called 'X-AnonAddy-Authentication-Results'. This header shows the original email's authentication results and will show you why the email failed its DMARC checks. You can paste the headers into the [email header analyser](/tools/email-header-analyser/) to have this explained in plain English.

## Does addy.io strip out the banner information when I reply to an email? {#does-addy-io-strip-out-the-banner-information-when-i-reply-to-an-email}

Yes, the email banner "This email was sent to..." will be automatically removed when you reply to any messages. You can test this by replying to yourself from one of your aliases.

Make sure not to alter or edit the email banner as this may cause issues when trying to match and remove it. You can still remove it manually from the quoted message of your reply if you wish.

## Will people see my real email if I reply to a forwarded one? {#will-people-see-my-real-email-if-i-reply-to-a-forwarded-one}

No, your real email will not be shown, the email will look as if it has come from us instead. Just make sure not to include anything that might identify you when composing the reply, i.e. your full name.

## Can emails have attachments? {#can-emails-have-attachments}

Yes you can add attachments to emails forwarded and replies. Attachments count towards your bandwidth.

## What is the max email size limit? {#what-is-the-max-email-size-limit}

The max email size is currently set to 25MB (including attachments).

## Do you provide SMTP credentials for aliases? {#do-you-provide-smtp-credentials-for-aliases}

No, you cannot send directly from your aliases using SMTP credentials in your email client. Please see the [replying from aliases](/help/replying-to-email-using-an-alias/) and [sending from aliases](/help/sending-email-from-an-alias/) help articles.

<h3 class="faq-category">Encryption</h3>

## Do you store emails? {#do-you-store-emails}

Emails are only ever stored in the event of a failed delivery, and only if you have this option enabled in your account settings.

## Are attachments encrypted too? {#are-attachments-encrypted-too}

Yes attachments are part of the email body and are also encrypted if you have it enabled.

## Are forwarded emails signed when encryption is enabled? {#are-forwarded-emails-signed-when-encryption-is-enabled}

Yes when you have encryption enabled all forwarded emails are signed using our no-reply@addy.io private key.

You can add this key to your own keyring so that you can verify emails have come from us.

The fingerprint of the no-reply@addy.io key is <span class="break-words">"26A987650243B28802524E2F809FD0D502E2F695"</span> you can find the key on [https://keys.openpgp.org](https://keys.openpgp.org/search?q=26A987650243B28802524E2F809FD0D502E2F695).

## Is my public GPG/OpenPGP key removed when I reply/send from an alias? {#is-my-public-gpgopenpgp-key-removed-when-i-reply-send-from-an-alias}

Yes, any attached GPG/OpenPGP public keys or GPG/OpenPGP signatures are automatically removed when replying or sending from an alias. This is to prevent you accidentally revealing your real email address which is usually shown as an identity in your public key.

<h3 class="faq-category">Recipients & delivery</h3>

## Does this work with any email provider? {#does-this-work-with-any-email-provider}

Yes this will work with any provider, although I can't guarantee it won't land in spam initially.

## I'm not receiving any emails, what's wrong? {#im-not-receiving-any-emails-whats-wrong}

Please make sure to add no-reply@addy.io and any aliases you use to your address book and also to check your spam folder. Make sure to mark emails from addy.io as safe if they turn up in spam.

If an alias has been deleted and you try to send email to it, the emails will be rejected with an error message - "550 5.1.1 Recipient address rejected: Address does not exist". If you've since restored it but a sender's emails still aren't arriving, see [My alias is active but some sender's emails aren't arriving](#my-alias-is-active-but-some-senders-emails-arent-arriving-whats-wrong).

Check that you have not deactivated the alias, custom domain or additional username. When any of these are deactivated, emails will be silently discarded, they will not be rejected or return any error message.

The sender of the email may be failing SPF, DMARC or DNS blacklist checks resulting in the email being rejected. The sender should also have correct reverse DNS setup and use a FQDN as their hostname. If the sender received a bounce message, they can paste it into the [SMTP error code lookup](/smtp-errors/) to see what it means.

If you are forwarding emails to an icloud.com email address some users are having issues with a small number of emails being rejected (often those from Facebook).

For some reason Apple seems to think these emails are spam/phishing and returns this error message:

> Diagnostic-Code: smtp; 550 5.7.1 [CS01] Message rejected due to local policy.

If you are having issues with emails being rejected as "possibly spammy" by Google, iCloud or Microsoft then please try the following steps if you can:

1. **Replace the email subject** by going to your settings in addy.io
2. Try adding a GPG key and **enabling encryption**. This will prevent the email's content being scanned and reduce the chance of it being rejected.
3. Enable the option to hide and encrypt the email subject
4. Try disabling the banner information on forwarded emails
5. Try adding the alias email (and/or domain) to your contact list (address book) or safe senders list if possible

For Outlook, Hotmail or MSN you can find instructions on how to add a domain to your safe senders list [here](https://support.microsoft.com/en-gb/office/safe-senders-in-outlook-com-470d4ee6-e3b6-402b-8cd9-a6f00eda7339).

I will also soon be adding an option to change the format of the display from part of the "From:" header.

If neither of the above options work then please try changing to another recipient so that you can continue to receive emails.

If you still aren't receiving emails please contact me.

## My alias is active but some sender's emails aren't arriving, what's wrong? {#my-alias-is-active-but-some-senders-emails-arent-arriving-whats-wrong}

If an alias was recently deleted, or your account on the Free plan was over its monthly bandwidth limit, emails sent during that time will have been rejected with an error such as `550 5.1.1 Recipient address rejected: Address does not exist` or `552 5.2.2 Recipient address rejected: User over quota`.

When a sender gets one of these errors they will often add your alias to a suppression list (also called a bounce list). They then stop trying to send to that address, even after it starts working again. Because they never make another delivery attempt, nothing reaches addy.io, so nothing appears in your failed deliveries and I can't fix it from this end.

To check, send a test email to the alias from a different email address. If it arrives then the alias is working and the sender is suppressing it.

Some senders clear these entries after a while, but many keep them until someone removes them, so waiting may not help. You have two options:

1. **Use a new alias** - create a new alias and change your email address on that website or service. This is usually the quickest fix.
2. **Ask the sender to remove it** - contact their support team, tell them your address was temporarily rejecting emails but is working again, and ask them to remove it from their suppression list.

If you might want an alias again later, [deactivate](/help/deactivating-email-aliases/) it instead of deleting it. Emails to a deactivated alias are silently discarded, so the sender doesn't get a bounce.

<h3 class="faq-category">Subscriptions</h3>

## Why are some features paid only? {#why-are-some-features-paid-only}

addy.io offers a generous **Free plan** so you can use email aliases to protect your real address without paying anything. The Free plan includes unlimited standard aliases (within your monthly bandwidth limit), forwarding to your recipient, and some shared-domain aliases.

Some features are more expensive to operate or are more likely to be abused, so they are available on **Lite** and **Pro** plans only. Paid subscriptions help cover server costs and keep addy.io running for everyone.

For example, to block tracking pixels addy has to scan the HTML of each forwarded email to find and remove matching images. Doing that for every Free account as well would add a lot of extra processing on every forward.

addy.io is independently run and open-source; there is no venture capital funding, so subscriptions are what keep the service online rather than ads or selling user data.

The most common example is **replying to and sending from an alias** (anonymous replies and new outbound mail from your alias address). These are **not included on the Free plan**. If you try to reply or send from an alias on a Free account, the message will not be delivered and you will receive an email notification that the feature requires a paid plan.

Other paid-only features include **custom domains**, **additional usernames**, **rules**, **blocklist**, access to some **alias domains**, higher **bandwidth**, and more **shared-domain aliases**.<span data-pricing> A full comparison is on the [pricing page](/pricing/).</span>

**Why not allow free users to reply or send even once a day or once a week?** Outbound mail from aliases is frequently abused for spam, phishing, and bulk signups. Even a small free allowance would attract bad actors and could damage the reputation of addy.io mail servers, which would affect email delivery for all users.

## What happens if I have a subscription but then cancel it? {#what-happens-if-i-have-a-subscription-but-then-cancel-it}

If you cancel your subscription it will remain active until the end of your current billing cycle, you will still be able to use your paid plan features until the billing cycle ends.

A few days before your billing cycle ends you will receive an email letting you know the steps you need to take to prevent the loss of any emails. Shortly after your subscription ends the following will happen:

* Any custom domains will be **deactivated**
* Any additional usernames will be **deactivated**
* If you have any more than **1 recipient** they will be **deactivated**
* Paid account settings will be reverted to default values
* Any aliases using paid plan only domains will be **deactivated** (the only alias domains available on the Free plan are `anonaddy.me` and `anonaddy.com`)
* If you have any more than 10 aliases using a shared domain e.g. anonaddy.me they will be **deactivated**
* If your account username has catch-all disabled then it will be enabled
* Any entries in your **blocklist** will no longer block emails

You are sent an email informing you that your account has been downgraded to the Free plan.

You will not be able to activate any of the above again until you resubscribe.

If you resubscribe within 90 days, all of the above changes will be automatically reverted.

## If I subscribe will Stripe see my real email address? {#if-i-subscribe-will-stripe-see-my-real-email-address}

When you subscribe you can choose which email to provide to Stripe, feel free to use an alias. This email will be used for notifications from Stripe such as; if your card payment fails or if your card has expired.

## Do you offer student discount? {#do-you-offer-student-discount}

Currently, addy.io does not offer any student discounts.

## Do you offer Duo or Family plans? {#do-you-offer-duo-or-family-plans}

Yes. **Duo** (2 members total, including the owner) and **Family** (5 members total, including the owner) let one person pay for **full Pro** on each member's own independent account. Accounts stay separate - aliases, recipients and usernames are not shared. The owner can optionally share a custom domain so members can create their own aliases on a domain the household already uses. Any member can also deliver one of their aliases to another member, without seeing that person's email address.

You invite existing addy.io accounts by username. Members who already have their own paid subscription need to cancel it before accepting an invite. You can pay with card / PayPal (monthly or yearly) or cryptocurrency (yearly only). Duo and Family are not available through the App Store or Play Store.

See <span data-pricing>the [pricing page](/pricing/) for current prices, and </span>[Duo and Family plans](/help/duo-and-family-plans/) in the Help Centre for how to subscribe, invite members, share custom domains, deliver aliases to each other and manage seats.

## Do you offer business or enterprise plans? {#do-you-offer-business-or-enterprise-plans}

addy.io's plans are made for individuals and households, so there is no business or enterprise plan to subscribe to here.

If your company needs more than that, for example aliases for a whole team, shared inboxes such as `sales@` or `invoices@`, roles for different members of staff, or an API and webhooks for your own systems, please get in touch through the [contact page](/contact/) and tell me a little about what you need.

## Can I use addy.io to hide my customers' email addresses from each other? {#can-i-use-addy-io-to-hide-my-customers-email-addresses-from-each-other}

Not with an addy.io account. An alias forwards email to your own verified recipients, so it protects your address. It isn't designed to connect two other people, such as a buyer and a seller on a marketplace, so that they can email each other without either seeing the other's real address.

If that is what you are looking for, two-way masking for a marketplace or a platform, please get in touch through the [contact page](/contact/) and tell me a little about your platform.

<h3 class="faq-category">Plans & limits</h3>

## Is there a limit to how many emails I can forward? {#is-there-a-limit-to-how-many-emails-i-can-forward}

Not unless you are really going to town. Each user is throttled to 200 emails per hour through the server.

## Is there a limit to how many aliases I can create per hour? {#is-there-a-limit-to-how-many-aliases-i-can-create-per-hour}

Currently you are limited to creating 10 new aliases per hour on the free plan, 20 per hour on the Lite plan and 50 per hour on the Pro plan. If you try to create more than this the emails will be deferred until you are back below the limit.

## How is my bandwidth calculated? {#how-is-my-bandwidth-calculated}

Each time a new email is received Postfix calculates its size in bytes. A column in the database is then simply incremented by that size when the email is forwarded or a reply is sent. At the start of each month your bandwidth is reset to 0.

I don't use rolling 30 day total as the only way to do this would be to log the date and size of every single email received.

Blocked emails do not count towards your bandwidth (e.g. if an alias is inactive or deleted).

On Lite you can also reset this month's usage mid-month (one free reset per calendar year, then a paid one-off). See [What happens if I go over my bandwidth limit](#what-happens-if-i-go-over-my-bandwidth-limit-in-a-given-month).

## How many emails can I receive before I go over my bandwidth limit? {#how-many-emails-can-i-receive-before-i-go-over-my-bandwidth-limit}

The average email is about 76800 bytes (75KB), this is roughly equivalent to 7,000 words in plain text. So the 10MB monthly allowance would be around 140 emails and the Lite plan's 100MB would be almost 1,400 emails.

## What happens if I go over my bandwidth limit in a given month? {#what-happens-if-i-go-over-my-bandwidth-limit-in-a-given-month}

If you get close to your limit (over 80%) you'll be sent an email letting you know. What happens after you go over depends on your plan:

* **Free** - the server will respond to any delivery attempts to your aliases with `552 5.2.2 Recipient address rejected: User over quota` until your bandwidth resets the next calendar month, or you [upgrade](https://app.addy.io/settings/subscription) to Lite or Pro.
* **Lite** - the first time you hit the 100MB limit in a calendar year, your usage for that month is automatically reset to 0 and forwarding continues. You get **one free reset per calendar year**. If you hit the limit again in the same year, the server temporarily defers new mail with `452 4.2.2 User over quota` and the sender keeps retrying, usually for a few days. You can <span data-pricing>buy a one-off reset for $5 / €5 / £5 from the [subscription page](https://app.addy.io/settings/subscription), </span>wait until the next calendar month, or upgrade to Pro while the sender is still retrying, and that mail can be delivered. After the sender gives up, that message will not arrive. A reset only zeros this month's usage; your monthly 100MB limit stays the same.
* **Pro** - there is no monthly bandwidth limit.

<h3 class="faq-category">Apps & extensions</h3>

## Is there a browser extension? {#is-there-a-browser-extension}

Yes there is an [open-source](https://github.com/anonaddy/browser-extension) browser extension available to download for [Firefox](https://addons.mozilla.org/en-GB/firefox/addon/addy_io/), [Chrome](https://chrome.google.com/webstore/detail/addyio-anonymous-email-fo/iadbdpnoknmbdeolbapdackdcogdmjpe), [Edge](https://microsoftedge.microsoft.com/addons/detail/addyio-anonymous-email/ohjlgpcfncgkijjfmabldlgnccmgcehl) and [Safari](https://apps.apple.com/app/addy-io-extension/id6670220050) (also available on other chromium based browsers such as Brave and Vivaldi). You can use the extension to generate new aliases remotely.

## Is there an Android app? {#is-there-an-android-app}

Yes, there's the official [open-source](https://github.com/anonaddy/addy-android) Android app created by [Stjin](https://x.com/Stjinchan) that is available to download from the [Play Store](https://play.google.com/store/apps/details?id=host.stjin.anonaddy) and [F-Droid](https://f-droid.org/packages/host.stjin.anonaddy).

## Is there an iOS app? {#is-there-an-ios-app}

Yes, there's the official [open-source](https://github.com/anonaddy/addy-ios) iOS app created by [Stjin](https://x.com/Stjinchan) that is available to download from the [App Store](https://apps.apple.com/app/addy-io/id6563138633).

## Is there a Raycast extension? {#is-there-a-raycast-extension}

Yes, [http.james'](https://httpjames.space/) [open-source](https://github.com/raycast/extensions/tree/cceffa51046266f25819f800316561b783c52663/extensions/anonaddy/) extension is available on the [Raycast Store](https://www.raycast.com/http.james/anonaddy).

<h3 class="faq-category">Acceptable use</h3>

## Can I mark emails forwarded to me by addy.io as spam? {#can-i-mark-emails-forwarded-to-me-by-addy-io-as-spam}

No, you must not mark messages forwarded to you by addy.io as spam as this can damage the reputation of the mail servers and is against the [terms and conditions](/terms).

If an alias is receiving spam messages then please deactivate it or delete it.

addy.io is signed up to multiple feedback loops (FBLs) that trigger a notification when any messages are marked as spam. Repeatedly marking messages as spam will result in your account being disabled.

## Can I use aliases to create multiple accounts on other websites and services? {#can-i-use-aliases-to-create-multiple-accounts-on-other-websites-and-services}

No, you must not use addy.io to create large numbers of accounts on other websites/services as this is against the [terms and conditions](/terms).

## Can I have multiple Free accounts? {#can-i-have-multiple-free-accounts}

Having multiple Free accounts is not considered an acceptable use of our service. Any users found to be abusing this rule may have their accounts disabled. This does not apply to those with a paid subscription.

## How do you prevent spammers? {#how-do-you-prevent-spammers}

The following is in place to help prevent spam:

* Rspamd - Fast, free and open-source spam filtering system
* DNS blacklist checks - spamhaus.org
* SPF, DKIM - to check the SPF record on the sender's domain
* DMARC - to check for email spoofing and reject emails that fail
* FQDN - the sender must be using a valid fully qualified domain name
* PTR record check - if the sender has no valid PTR record it is rejected

<h3 class="faq-category">Privacy & trust</h3>

## Does addy.io block tracking pixels? {#does-addy-io-block-tracking-pixels}

Yes. On Lite and Pro, addy.io can remove known tracking pixels from forwarded HTML emails so senders cannot tell when you opened a message. This is enabled by default. You can turn it off in **Settings > General**.

If pixels are removed, the email banner includes a **View report** link. The report data is encoded in the URL and is not stored in the database.

For details, limits, and how to change the setting, see [Blocking tracking pixels in forwarded emails](/help/blocking-tracking-pixels-in-forwarded-emails/). To check an email for trackers yourself, use the [email tracker checker](/tools/email-tracker-checker/).

## Where is the server located? {#where-is-the-server-located}

The server is located in Amsterdam, Netherlands with [Greenhost.net](https://greenhost.net/). Greenhost focuses greatly on privacy and security and their servers run entirely on Dutch wind energy. The backup mail server is located in Warsaw, Poland with [UpCloud](https://upcloud.com).

## What if I don't trust you? {#what-if-i-dont-trust-you}

It's good to keep your guard up when online so you should never trust anyone 100%. I'll try my best to be as honest and transparent as I can but if you still aren't convinced you can always just fire up your own server and self-host this application. You'll need to know about server administration and PHP. You can find more information [here](/self-hosting).

## How do I know this site won't disappear next month? {#how-do-i-know-this-site-wont-disappear-next-month}

I am very passionate about this project. I use it myself every day and will be keeping it running indefinitely. The service also provides me with an income.

## What happens to addy.io if you die? {#what-happens-to-addy-io-if-you-die}

I do have someone in place who can keep the service running in the event of me not being here. They are able to continue paying for the servers that host addy.io and the domains that it uses. All addy.io domains also always have over 5 years until they expire.

They would make an X announcement informing all users that they would be keeping the service running. You would then be able to decide whether you'd like to continue using addy.io or start to update your email addresses.

## Is the application tested? {#is-the-appliction-tested}

Yes it has over 400 automated PHPUnit tests written and forwards millions of emails each month.

## How do I host this myself? {#how-do-i-host-this-myself}

You will need to set up your own server with Postfix so that you can pipe the received mail to the application. You can find more information [here](/self-hosting).

For those who prefer using Docker there is an image you can use here - [github.com/anonaddy/docker](https://github.com/anonaddy/docker).

<h3 class="faq-category">Contact</h3>

## I couldn't find an answer to my question, how can I contact you? {#i-couldnt-find-an-answer-to-my-question-how-can-i-contact-you}

For any other questions just send an email to the address shown on the [contact page](/contact).
