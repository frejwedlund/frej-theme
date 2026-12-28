---
description: Get in touch with composer and music engraver Frej Wedlund about performances, commissions, scores, parts and engraving.
cover: table.jpg
cover_alt: 'Boots under a café table'
cover_credit: ''
cover_focus: '50% 84%'
direction:
  text: 'As long as it’s intimate, very strange or odd, very fragile, and rough around the edges.'
  source: 'Just another campfire song'
title: Contact
menu: Contact
form:
  name: contact
  fields:
    name:
      label: Name
      type: text
      validate:
        required: true
    email:
      label: Your email address
      type: email
      validate:
        required: true
    message:
      label: Message
      type: textarea
      validate:
        required: true
    website:
      type: honeypot
  buttons:
    submit:
      type: submit
      value: Send
  process:
  - email:
      subject: Message from {{ form.value.name|raw }} via frejwedlund.se
      content_type: text/plain
      body: '{{ form.value.message|raw }}


        --

        Sent from the contact form on frejwedlund.se by {{ form.value.name|raw }}, {{ form.value.email|raw }}

        '
      reply_to: '{{ form.value.email }}'
  - reset: true
  - redirect: /contact/sent
---

Write to me about performances, commissions, scores and parts.

Many of my works are published by [Edition S](https://edition-s.dk/composers/frej-wedlund) in Copenhagen, and some by Gehrmans Musikförlag in Stockholm. For unpublished works, get in touch and I’ll send the materials.

I also work as a [music engraver](/engraving), and engraving inquiries are welcome here too.
