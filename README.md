# LearningLibraryPal

Turn a facilitator's materials into a shareable learning library: create a session, add sources, review AI synthesis, and share a participant page with resources, an agenda, inquiry questions, and optional AI learning companions.

Google Apps Script hosts the application. Google Sheets stores session data; Drive stores source materials. Gemini generates drafts that facilitators review. Google account permissions, Apps Script quotas, and Gemini billing/quotas apply.

## Start from a Google Sheet

If you received the clean template, open its copy link or choose **File → Make a copy**. Keep your copy in **My Drive**. Google copies the bound script along with the spreadsheet. Your copy has its own Apps Script project and needs its own setup and deployment. [Google's bound-script guide](https://developers.google.com/apps-script/guides/bound)

To distribute a template, share a clean Sheet that has the source installed and has never been configured or used for real sessions. Give the intended recipients **Viewer** access with copying enabled, then send the Sheet link ending in `/copy`. Give edit access only to trusted maintainers, since Sheet editors can edit the bound script. Share the participant web-app link separately.

### Install from GitHub

If you have no template, create a fresh bound Sheet from this repository. Use Node.js 22 or newer and a Google account that can create Apps Script projects.

```bash
git clone https://github.com/inquiredu/LearningLibraryPal.git
cd LearningLibraryPal
npm ci --ignore-scripts
npm run setup
npm run open
```

Setup asks you to enable the [Apps Script API](https://script.google.com/home/usersettings) and sign in using the pinned clasp CLI. It creates a new bound project by default and uploads the source. If you deliberately select an existing project, confirm its full Script ID. The same commands work in Codespaces. Alternatively, use the copied Sheet workflow to skip local tooling.

### Configure and deploy your copy

1. Reload the Sheet and choose **Learning Library Engine → Initial Setup**. Approve the Google permissions using the owner account. Save to initialize the copy. To enable AI, enter your own [Gemini API key](https://aistudio.google.com/app/apikey) and a model available to your account. The default is `gemini-3.8-flash`.
2. In the Sheet, open **Extensions → Apps Script → Deploy → New deployment → Web app**. Select **Execute as: Me** and **Who has access: Only myself**. Deploy using the Sheet owner account.
3. Copy the deployment URL ending in `/exec`. Open **Initial Setup** again, paste it into **Dashboard deployment URL**, and save. Open the dashboard from the Sheet menu and complete the [pilot checklist](docs/PILOT.md).
4. To serve participants, create a second web app deployment from the same Apps Script project and version, with **Execute as: Me** and the access level your participants need. **Anyone** permits anonymous access where Google allows it. Save that deployment's `/exec` URL as **Participant deployment URL** in Initial Setup. If you use a single deployment, leave the participant URL blank.

See [Google's web app guide](https://developers.google.com/apps-script/guides/web) for deployment and access options. Workspace policy may limit the available audiences. Use **Only myself** until you are ready to test another audience.

**Facilitator access.** The dashboard and draft preview require a verified facilitator identity. The owner is allowed by default. To add facilitators, explicitly set `ALLOWED_EMAILS` or `ALLOWED_DOMAIN` in `Config.js`, redeploy, and verify each intended account. Google may withhold a visitor's email on an owner-executed deployment, particularly across domains. [Google's identity limitations](https://developers.google.com/apps-script/reference/base/session#getActiveUser())

## Use the library

1. **Create a session** with a theme, date, and audience.
2. **Add materials** through Drive browsing or links. Planning documents, agendas, facilitator guides, and context documents default to internal visibility.
3. **Synthesize** if AI is configured. Review the generated summaries, agenda, and questions. In **Manage**, select the resources participants should see.
4. **Preview draft** on the dashboard. Check generated text, resource links, and Drive permissions. Click **Publish library** when the page is ready.
5. Open **Participant page**, copy its URL, and share it. To replace the shared page, review the new draft and click **Publish update**. **Unpublish** withdraws the page from that URL.

Publishing saves a snapshot in the Sheet. Later edits and synthesis runs stay in the draft until you publish again. Treat everything in a published snapshot as visible to the deployment's audience. Drive links still require their own permissions. Unpublishing withdraws the app page. If you shared source files directly or embedded exported content elsewhere, manage that access separately.

Skills, NotebookLM prompts, the page designer, and Live Capture are optional. Review email content and recipients in the dashboard before sending. If a send fails partway through, check deliveries before attempting a retry.

Synthesis saves each completed resource and pauses between resources after about four minutes. Click **Synthesize** again to process unfinished resources; completed rows are skipped. **Re-synthesize** resets completion markers once. If interrupted, use ordinary **Synthesize** to resume. Failed rows retain an error message in the resource sheet. Files discovered automatically in `01_Research` start internal until you choose to make them public. Avoid direct Sheet row edits while synthesis is running.

## Develop and verify

```bash
npm run check   # Server/client JavaScript, shell and manifest syntax
npm test        # Local mocked regression tests; no Google access or email sends
npm run push   # Upload source to your configured project; does not update /exec
```

`.claspignore` allows only root application JavaScript/HTML and `appsscript.json`. Tests, dependencies, documentation and credentials are excluded. `.clasp.json` is local and ignored by Git.

After uploading, update each active Apps Script web-app deployment to a **New version** to make the changes live.

**Upgrading an existing installation.** Back up the current Sheet and keep the deployment IDs. Run **Initial Setup → Save** from the original bound Sheet as its owner and record the correct dashboard and participant URLs. Existing session data is retained. After the upgrade, existing participant links return unavailable until you preview and publish those sessions. Review and republish any active sessions during the rollout. Live Capture table and wall links continue to use their separate session keys.

The clean template and its copies are independent of the Firebase project. Verify the [pilot checklist](docs/PILOT.md) with your Google account before broad distribution.

## References

- [Architecture](ARCHITECTURE.md)
- [Pilot verification](docs/PILOT.md)
- [Revival scope and follow-up work](docs/REVIVAL.md)
- [Live capture](docs/LIVE_CAPTURE.md) — proof of concept: tables send cards from phones, facilitators group them with an AI draft, posters print from Slides
- [Contributing](CONTRIBUTING.md)
- [Historical handoff](HANDOFF.md) — historical feature notes, not current setup instructions
