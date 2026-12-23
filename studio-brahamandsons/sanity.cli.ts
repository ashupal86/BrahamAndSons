import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'o88u8n5h',
    dataset: 'production'
  },
  // Deployed at https://brahamandsons.sanity.studio
  studioHost: 'brahamandsons',
  deployment: {
    appId: 'pcyigbsfhjaune5imrjq7618',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
