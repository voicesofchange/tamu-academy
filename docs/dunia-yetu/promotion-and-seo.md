# Dunia Yetu: search metadata and promotional copy

**Status: drafts for use at publication only.** The course is an unpublished draft. Do not post any of this, or call the course available, until publication has been authorised and the live course page has been checked. Every claim below matches content that exists in this branch.

## Search and sharing metadata

| Field | Value |
|---|---|
| Page title | Dunia Yetu: Understanding Africa Through Earth Observation \| Tamu Academy |
| Meta description (155 characters max) | A free beginner course from Tamu Academy: learn how satellite imagery and open environmental data help us understand Africa's land, water, food and communities. |
| Canonical URL | https://tamuacademy.org/courses/dunia-yetu |
| Social title | Dunia Yetu: see Africa through Earth observation |
| Social description | Six modules, eighteen lessons and a final project: read satellite images, calculate NDVI and investigate a place you know, with real African case studies. |
| Sharing image | `public/media/dunia-yetu/covers/course-cover.jpg` (original illustration) |
| Learning areas | AI, Technology and Digital Futures (primary); Economics and Development (also listed) |
| Discovery terms | Earth observation; remote sensing for beginners; satellite imagery; environmental literacy; African environmental education; climate resilience; agriculture; water management; sustainable development; community research |

Template course pages do not currently set per-page metadata; the sitemap entry is already wired and gated on `DUNIA_YETU_PUBLISHED`. Before publication, add `PageMeta` with the values above to `src/pages/DuniaYetuCourse.jsx` (using the existing `src/components/seo/PageMeta.jsx`).

Suggested schema.org `Course` data, for `StructuredData` if used:

```json
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Dunia Yetu: Understanding Africa Through Earth Observation",
  "description": "A beginner course on how satellite imagery, environmental data and community knowledge help us understand Africa's environments, economies and development.",
  "provider": { "@type": "Organization", "name": "Tamu Academy", "url": "https://tamuacademy.org" },
  "inLanguage": "en",
  "educationalLevel": "Beginner",
  "isAccessibleForFree": true,
  "timeRequired": "PT6H",
  "url": "https://tamuacademy.org/courses/dunia-yetu"
}
```

Set `isAccessibleForFree` to match the course's real price at publication.

## Short description (about 50 words)

Dunia Yetu means "Our World" in Kiswahili. This beginner course from Tamu Academy shows how satellites observe Africa's land, water, rainfall, cities and night lights. It also shows how to read those images carefully, and how to investigate a place you know. No science background needed; every activity works on a phone.

## Course catalogue announcement

**New course: Dunia Yetu: Understanding Africa Through Earth Observation**

What can satellites tell us about our farms, lakes, cities and communities, and what can't they? In six modules and eighteen short lessons, you will:

- learn how remote sensing works, from the electromagnetic spectrum to orbits and resolution;
- read true- and false-colour images of real places: Lake Chad, the Nile Delta, Lake Victoria, the Kafue Flats, Cairo and the Shebelle River;
- calculate NDVI and understand what it can and cannot say about vegetation;
- see why nighttime lights are not a count of homes with electricity;
- finish with *My Community from Space*, a project on a place you know, which you assess yourself against a published rubric.

About 4–6 hours, plus 2–3 hours for the final project. Earn a Tamu Academy Certificate of Completion.

## Website announcement

Tamu Academy has opened **Dunia Yetu**, an introductory course in Earth observation for learners across Africa and the diaspora. It uses openly published imagery and science from NASA, the U.S. Geological Survey, the European Copernicus programme and the World Bank, cited throughout. It keeps one idea at its centre: satellite images are evidence to be read carefully, alongside community knowledge and official statistics. Tamu Academy developed the course and issues its certificate; the organisations cited are sources of information and do not endorse it.

## Social media post

Satellites have watched Africa for more than 50 years. 🌍 Dunia Yetu, a new Tamu Academy course, teaches you to read that record: rainfall, vegetation, lakes, cities and night lights, and to say clearly what the images can and cannot show. Beginner friendly, phone friendly. [link]

## Learner announcement email

**Subject:** New at Tamu Academy: see your world from space

Habari,

Our newest course, **Dunia Yetu: Understanding Africa Through Earth Observation**, is now open.

In six modules you will learn how satellites observe the Earth, practise reading real images of African places, calculate a vegetation index, and finish with a short project about a community you know. You need no background in science or technology, and the lessons work on a phone, with a low-data option.

Start when you are ready: [course link]

With warm regards,
The Tamu Academy team

## Claims checklist (verify at publication)

- "Free": confirm the course's price setting.
- "Now open": only after the flag is switched on, the modules are published and the live page has been checked.
- "About 4–6 hours": matches the module estimates (50 + 55 + 65 + 55 + 55 + 50 minutes, plus the project).
- "Works on a phone": tested at 320–390 px in this branch (see testing-results.md).
