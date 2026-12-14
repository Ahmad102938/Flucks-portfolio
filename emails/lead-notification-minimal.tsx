// Preview only: the lead alert for a minimal submission with no tracking data or booking link.
import LeadNotification from "./lead-notification";
import { emptyTracking, minimalConfig, minimalLead, sampleRefId, sampleSubmittedAt } from "./components/sample-data";

const MinimalLeadNotification = (props: Parameters<typeof LeadNotification>[0]) => <LeadNotification {...props} />;

MinimalLeadNotification.PreviewProps = {
    lead: minimalLead,
    refId: sampleRefId,
    submittedAt: sampleSubmittedAt,
    config: minimalConfig,
    meta: { tracking: emptyTracking, ipCountry: "", device: "" },
};

export default MinimalLeadNotification;
