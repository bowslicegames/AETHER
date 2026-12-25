use serde::Serialize;

/// Small, serialisable snapshot for the desktop shell.
/// This is deliberately independent of inference and Windows automation.
#[derive(Clone, Debug, Serialize)]
pub struct RuntimeStatus {
    pub state: String,
    pub presence: String,
    pub inference_ready: bool,
    pub automation_ready: bool,
}

impl Default for RuntimeStatus {
    fn default() -> Self {
        Self {
            state: "initialising".into(),
            presence: "idle".into(),
            inference_ready: false,
            automation_ready: false,
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn default_status_does_not_claim_unimplemented_features() {
        let status = RuntimeStatus::default();
        assert!(!status.inference_ready);
        assert!(!status.automation_ready);
        assert_eq!(status.presence, "idle");
    }
}
