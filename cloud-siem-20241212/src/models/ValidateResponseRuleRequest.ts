// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ValidateResponseRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The sample input mode. The two modes cannot be used at the same time.
   * 
   * - **NORMALIZED**: Use the normalized samples in SamplesJson (default).
   * - **SOURCE_IDS**: Read the current snapshot based on SourceType and SourceIdsJson, and retrieve up to 100 samples.
   * 
   * @example
   * NORMALIZED
   */
  inputMode?: string;
  /**
   * @remarks
   * The language of the response message.
   * 
   * - **zh**: Chinese (default).
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The region where the data management center is located.
   * 
   * - **cn-hangzhou**: Assets in the Chinese mainland and Hong Kong (China).
   * - **ap-southeast-1**: Assets outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The JSON array string of the action configuration. When adding an alert tag, the value of eventTag is the JSON string of the tag array.
   * 
   * @example
   * [{"actionType":"addAlertTag","eventTag":"[\"needs-review\"]"}]
   */
  responseActionConfig?: string;
  /**
   * @remarks
   * The action type. Separate multiple values with commas (,). If the action type is missing, the simulation result is UNKNOWN.
   * 
   * - **doPlaybook**: Run a playbook.
   * - **changeEventStatus**: Change the event status.
   * - **changeThreatLevel**: Change the event threat level.
   * - **addEventTag**: Add an event tag.
   * - **deleteEventTag**: Delete an event tag.
   * - **alertWhitelist**: Add an alert to the whitelist.
   * - **changeAlertStatus**: Change the alert status.
   * - **addAlertTag**: Add an alert tag.
   * - **deleteAlertTag**: Delete an alert tag.
   * 
   * @example
   * addAlertTag
   */
  responseActionType?: string;
  /**
   * @remarks
   * The JSON string of the matching condition. This parameter is required when simulating a new rule. The maximum size is 64 KiB, and the maximum number of nodes is 100. The depth of the root node is 0, and the maximum depth is 12.
   * 
   * The logic parameter specifies how sub-conditions are combined.
   * 
   * - **&**: All conditions are met.
   * - **|**: At least one condition is met.
   * 
   * @example
   * {"logic":"&","conditions":[{"left":{"value":"alert_type"},"operator":"equals","right":{"value":"malware"}}]}
   */
  responseExecutionCondition?: string;
  /**
   * @remarks
   * The rule execution mode. During simulation, neither mode executes actions.
   * 
   * - **EXECUTE**: Execute.
   * - **WATCH**: Record only evaluation results without executing actions.
   * 
   * @example
   * EXECUTE
   */
  responseExecutionMode?: string;
  /**
   * @remarks
   * The ID of the saved rule. This parameter is not required when simulating a new rule.
   * 
   * @example
   * 100001
   */
  responseRuleId?: number;
  /**
   * @remarks
   * The trigger type. This parameter is required when simulating a new rule.
   * 
   * - **alert**: An alert is triggered.
   * - **event**: An event is triggered.
   * - **event_update**: An event is updated.
   * - **event_modify**: A compatible value for event update.
   * 
   * @example
   * alert
   */
  responseTriggerType?: string;
  /**
   * @remarks
   * Specifies whether to return the simulated samples.
   * 
   * - **true**: Return the samples. The total size of the samples and source information does not exceed 50 KiB.
   * - **false**: Do not return the samples (default).
   * 
   * @example
   * false
   */
  returnSamples?: boolean;
  /**
   * @remarks
   * The ID of the member accounts specified when an administrator views member data.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: number;
  /**
   * @remarks
   * The view type.
   * 
   * - **0**: Current Alibaba Cloud account.
   * - **1**: All accounts in the enterprise.
   * 
   * @example
   * 1
   */
  roleType?: number;
  /**
   * @remarks
   * The JSON array string of normalized samples. This parameter is required in NORMALIZED mode. It must contain 1 to 100 objects, and the maximum size is 256 KiB. The samples must contain the fields referenced by the conditions. For the event type, the data_type field must also be provided.
   * 
   * @example
   * [{"alert_type":"malware"},{"alert_type":"other"}]
   */
  samplesJson?: string;
  /**
   * @remarks
   * The JSON array string of source IDs. This parameter is required in SOURCE_IDS mode. It must contain 1 to 20 IDs, and the maximum size is 4,096 bytes. Each ID must be 1 to 128 characters in length, start with a letter or a digit, and can contain letters, digits, underscores (_), periods (.), colons (:), and hyphens (-). For duplicate IDs, only the first occurrence is retained.
   * 
   * @example
   * ["siem_0123456789abcdef0123456789abcdef"]
   */
  sourceIdsJson?: string;
  /**
   * @remarks
   * The source type. This parameter is required in SOURCE_IDS mode.
   * 
   * - **alert**: Alert.
   * - **incident**: Event.
   * 
   * @example
   * alert
   */
  sourceType?: string;
  static names(): { [key: string]: string } {
    return {
      inputMode: 'InputMode',
      lang: 'Lang',
      regionId: 'RegionId',
      responseActionConfig: 'ResponseActionConfig',
      responseActionType: 'ResponseActionType',
      responseExecutionCondition: 'ResponseExecutionCondition',
      responseExecutionMode: 'ResponseExecutionMode',
      responseRuleId: 'ResponseRuleId',
      responseTriggerType: 'ResponseTriggerType',
      returnSamples: 'ReturnSamples',
      roleFor: 'RoleFor',
      roleType: 'RoleType',
      samplesJson: 'SamplesJson',
      sourceIdsJson: 'SourceIdsJson',
      sourceType: 'SourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inputMode: 'string',
      lang: 'string',
      regionId: 'string',
      responseActionConfig: 'string',
      responseActionType: 'string',
      responseExecutionCondition: 'string',
      responseExecutionMode: 'string',
      responseRuleId: 'number',
      responseTriggerType: 'string',
      returnSamples: 'boolean',
      roleFor: 'number',
      roleType: 'number',
      samplesJson: 'string',
      sourceIdsJson: 'string',
      sourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

