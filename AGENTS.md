## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Site architecture

- Build and serve the site as static Astro pages. Use Astro components and Tailwind CSS for layouts and styling.
- Keep pages functional without JavaScript. Add client-side JavaScript only with explicit approval from the repository owner.
- Keep assets local. Do not add tracking, cookies, external scripts, or CDNs.
- Obtain approval from the repository owner before adding any dependency.

## Accessibility, performance, privacy, and security

- Use semantic HTML, accessible labels, descriptive link text, and appropriate image alternatives. Check keyboard navigation, visible focus, and color contrast.
- Keep pages lightweight. Optimize images and limit fonts and other assets to what the page needs.
- Minimize collection and exposure of personal information. Do not disclose private correspondence or personal information without explicit authorization.
- Keep credentials and other secrets out of version control and generated site output. Use placeholders in example environment files and validate untrusted input before publishing it.

## Editorial standards

- Publish factual, nonpartisan content. Verify factual claims against primary sources and link to the supporting record near each claim.
- Distinguish documented facts from estimates, proposals, and opinions. Identify uncertainty where the available records leave questions open.

## Repository and deployment control

- The repository owner retains control of all Git operations and deployments. Assistants may inspect Git status and diffs for verification. Leave staging, commits, branch creation, pushes, pull requests, and deployments to the repository owner.
