import { config, fields, singleton } from '@keystatic/core';

// Where the admin saves content:
// - `npm run dev`: local storage. Saving writes straight to the files on disk,
//   no sign-in needed, and you commit the changes yourself.
// - The deployed site (domain.com/keystatic): Keystatic Cloud. Editors sign in
//   with their keystatic.cloud account, and each save becomes a commit on the
//   GitHub repo. That commit triggers a new Cloudflare build, so the change
//   goes live a minute or two later.
//
// Replace the value below with your Keystatic Cloud project, written as
// "team-slug/project-slug" (shown in the project's URL on keystatic.cloud).
const KEYSTATIC_CLOUD_PROJECT = '12-12-26-southside/12-12-26-southside';

export default config({
  storage: import.meta.env.DEV ? { kind: 'local' } : { kind: 'cloud' },
  cloud: {
    project: KEYSTATIC_CLOUD_PROJECT,
  },
  ui: {
    brand: { name: 'Links page' },
  },
  singletons: {
    profile: singleton({
      label: 'Profile',
      path: 'src/content/profile',
      format: 'json',
      schema: {
        name: fields.text({
          label: 'Name',
          validation: { length: { min: 1 } },
        }),
        bio: fields.text({
          label: 'Bio',
          multiline: true,
        }),
        avatarDarkMode: fields.image({
          label: 'Avatar (Dark Mode)',
          description: 'Optional. A placeholder image is shown when this is empty. (For Dark Mode, best for a light image against a dark background.)',
          directory: 'public/images/avatar',
          publicPath: '/images/avatar/',
        }),
        avatarLightMode: fields.image({
          label: 'Avatar (Light Mode)',
          description: 'Optional. A placeholder image is shown when this is empty. (For Light Mode, best for a dark image against a light background.)',
          directory: 'public/images/avatar',
          publicPath: '/images/avatar/',
        }),
        header1: fields.text({
          label: 'Welcome Header',
          multiline: true,
        }),
        links1: fields.array(
          fields.object({
            label: fields.text({
              label: 'Label',
              validation: { length: { min: 1 } },
            }),
            href: fields.text({
              label: 'URL',
              description: 'A full URL (https://…) or mailto:you@example.com',
              validation: { length: { min: 1 } },
            }),
            icon: fields.image({
              label: 'Icon',
              description: 'Optional. Shown to the left of the label. A square image (SVG or PNG) works best.',
              directory: 'public/images/icons',
              publicPath: '/images/icons/',
            }),
          }),
          {
            label: 'Welcome to Southside!',
            itemLabel: (props) => props.fields.label.value || 'New link',
          },
        ),
        header2: fields.text({
          label: 'Sign-Ups Header',
          multiline: true,
        }),
        links2: fields.array(
          fields.object({
            label: fields.text({
              label: 'Label',
              validation: { length: { min: 1 } },
            }),
            href: fields.text({
              label: 'URL',
              description: 'A full URL (https://…) or mailto:you@example.com',
              validation: { length: { min: 1 } },
            }),
            icon: fields.image({
              label: 'Icon',
              description: 'Optional. Shown to the left of the label. A square image (SVG or PNG) works best.',
              directory: 'public/images/icons',
              publicPath: '/images/icons/',
            }),
          }),
          {
            label: 'Sign Ups:',
            itemLabel: (props) => props.fields.label.value || 'New link',
          },
        ),
      },
    }),
  },
});
