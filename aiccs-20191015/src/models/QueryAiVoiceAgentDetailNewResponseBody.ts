// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfigEventConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to disconnect the call when an intelligent answering service is detected.
   * 
   * @example
   * false
   */
  callAssistantHangup?: boolean;
  /**
   * @remarks
   * Specifies whether intelligent answering service detection is enabled.
   * 
   * @example
   * true
   */
  callAssistantRecognize?: boolean;
  /**
   * @remarks
   * Specifies whether the first mute event triggers the model.
   * 
   * @example
   * true
   */
  muteActive?: boolean;
  /**
   * @remarks
   * The mute duration in seconds. Minimum value: 3. Maximum value: 15.
   * 
   * @example
   * 5
   */
  muteDuration?: number;
  /**
   * @remarks
   * The number of consecutive mute events that trigger an automatic disconnection. Minimum value: 1. Maximum value: 5.
   * 
   * @example
   * 1
   */
  muteHangupNum?: number;
  /**
   * @remarks
   * The maximum call duration in seconds. Minimum value: 600. Maximum value: 3600. The call is automatically disconnected after the timeout.
   * 
   * @example
   * 1000
   */
  sessionTimeout?: number;
  static names(): { [key: string]: string } {
    return {
      callAssistantHangup: 'CallAssistantHangup',
      callAssistantRecognize: 'CallAssistantRecognize',
      muteActive: 'MuteActive',
      muteDuration: 'MuteDuration',
      muteHangupNum: 'MuteHangupNum',
      sessionTimeout: 'SessionTimeout',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callAssistantHangup: 'boolean',
      callAssistantRecognize: 'boolean',
      muteActive: 'boolean',
      muteDuration: 'number',
      muteHangupNum: 'number',
      sessionTimeout: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfigHangupConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the hang-up can be interrupted and canceled by the user.
   * 
   * @example
   * true
   */
  allowInterrupt?: boolean;
  /**
   * @remarks
   * The business judgment rule snippet that can be edited by the customer.
   * 
   * @example
   * Hang up directly at an appropriate time
   */
  customJudgePrompt?: string;
  /**
   * @remarks
   * The hang-up judgment mode.
   * 
   * @example
   * KEYWORD_ONLY (hangs up immediately upon keyword match) / KEYWORD_WITH_MODEL (keyword match + hang-up model review)
   */
  judgeMode?: string;
  /**
   * @remarks
   * The hang-up keywords.
   */
  keywords?: string[];
  /**
   * @remarks
   * The timing of the hang-up model judgment.
   * 
   * @example
   * IMMEDIATE / WAIT_USER_REPLY
   */
  modelJudgeTiming?: string;
  static names(): { [key: string]: string } {
    return {
      allowInterrupt: 'AllowInterrupt',
      customJudgePrompt: 'CustomJudgePrompt',
      judgeMode: 'JudgeMode',
      keywords: 'Keywords',
      modelJudgeTiming: 'ModelJudgeTiming',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowInterrupt: 'boolean',
      customJudgePrompt: 'string',
      judgeMode: 'string',
      keywords: { 'type': 'array', 'itemType': 'string' },
      modelJudgeTiming: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.keywords)) {
      $dara.Model.validateArray(this.keywords);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfigTransferConfig extends $dara.Model {
  /**
   * @remarks
   * The called number.
   * 
   * @example
   * 123111122222
   */
  calledNumber?: string;
  /**
   * @remarks
   * The calling number.
   * 
   * @example
   * 123111122222
   */
  callerNumber?: string;
  /**
   * @remarks
   * The type of the calling number.
   * 
   * @example
   * 48
   */
  callerNumberType?: number;
  /**
   * @remarks
   * The number of the answering party, such as the user\"s mobile phone number, customer service agent number, or machine number.
   * 
   * @example
   * 123111122222
   */
  callingNumber?: string;
  /**
   * @remarks
   * The type of the called number.
   * 
   * @example
   * 1
   */
  callingNumberType?: number;
  /**
   * @remarks
   * The code of the customer route.
   * 
   * @example
   * 123
   */
  customerRouteCode?: string;
  /**
   * @remarks
   * Specifies whether the transfer is enabled.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * The supplementary information.
   * 
   * @example
   * Additional information for the agent
   */
  extraInfo?: string;
  /**
   * @remarks
   * The prompt for agent transfer failure.
   * 
   * @example
   * Failure description
   */
  failureContent?: string;
  /**
   * @remarks
   * The code of the agent route.
   * 
   * @example
   * SEAT_CTI_A_NET
   */
  seatRouteCode?: string;
  /**
   * @remarks
   * The name of the agent route.
   * 
   * @example
   * Human agent
   */
  seatRouteName?: string;
  /**
   * @remarks
   * The business ID.
   * 
   * @example
   * 123
   */
  transferBizId?: string;
  /**
   * @remarks
   * The prompt for transferring to a human agent.
   * 
   * @example
   * Prompt
   */
  transferContent?: string;
  /**
   * @remarks
   * The type of the agent transfer.
   * 
   * @example
   * 73
   */
  transferType?: number;
  static names(): { [key: string]: string } {
    return {
      calledNumber: 'CalledNumber',
      callerNumber: 'CallerNumber',
      callerNumberType: 'CallerNumberType',
      callingNumber: 'CallingNumber',
      callingNumberType: 'CallingNumberType',
      customerRouteCode: 'CustomerRouteCode',
      enabled: 'Enabled',
      extraInfo: 'ExtraInfo',
      failureContent: 'FailureContent',
      seatRouteCode: 'SeatRouteCode',
      seatRouteName: 'SeatRouteName',
      transferBizId: 'TransferBizId',
      transferContent: 'TransferContent',
      transferType: 'TransferType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      calledNumber: 'string',
      callerNumber: 'string',
      callerNumberType: 'number',
      callingNumber: 'string',
      callingNumberType: 'number',
      customerRouteCode: 'string',
      enabled: 'boolean',
      extraInfo: 'string',
      failureContent: 'string',
      seatRouteCode: 'string',
      seatRouteName: 'string',
      transferBizId: 'string',
      transferContent: 'string',
      transferType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfigTtsConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether background audio is enabled.
   * 
   * @example
   * true
   */
  backgroundEnabled?: boolean;
  /**
   * @remarks
   * The ID of the background audio.
   * 
   * @example
   * 17
   */
  backgroundSound?: number;
  /**
   * @remarks
   * The volume of the background audio. Valid values:
   * - 0: Low.
   * - 1: Medium.
   * - 2: High.
   * 
   * @example
   * 1
   */
  backgroundVolume?: number;
  /**
   * @remarks
   * The account of the third-party voice platform.
   * 
   * @example
   * 75
   */
  customerAccountId?: number;
  /**
   * @remarks
   * Specifies whether audio mixing is enabled.
   * 
   * @example
   * true
   */
  mixingEnabled?: boolean;
  /**
   * @remarks
   * The ID of the audio mixing template.
   * 
   * @example
   * 1
   */
  mixingTemplate?: number;
  /**
   * @remarks
   * The resource ID. This parameter is required only for third-party voices.
   * 
   * @example
   * voice-12345
   */
  resourceId?: string;
  /**
   * @remarks
   * The speech rate of the TTS playback. Valid values: -200 to 200. Default value: 0.
   * 
   * @example
   * 0
   */
  ttsSpeed?: number;
  /**
   * @remarks
   * The voice style.
   * 
   * @example
   * longxiaoxia_v2p1
   */
  ttsStyle?: string;
  /**
   * @remarks
   * The volume of the TTS playback. Valid values: 0 to 100.
   * 
   * @example
   * 88
   */
  ttsVolume?: number;
  /**
   * @remarks
   * The voice code.
   * 
   * @example
   * V123ABC00
   */
  voiceCode?: string;
  /**
   * @remarks
   * The enumeration value of the TTS voice type. Valid values:
   * - `VOICE_TYPE_SYSTEM`: System voice.
   * - `VOICE_TYPE_CLONE`: Cloned voice.
   * - `VOICE_TYPE_DOUBAO`: Doubao voice.
   * - `VOICE_TYPE_MINIMAX`: Minimax voice.
   * - `VOICE_TYPE_OPENTTS`: Open voice.
   * - `VOICE_TYPE_BL_CUSTOM`: Custom premium cloned voice.
   * 
   * @example
   * false
   */
  voiceType?: boolean;
  static names(): { [key: string]: string } {
    return {
      backgroundEnabled: 'BackgroundEnabled',
      backgroundSound: 'BackgroundSound',
      backgroundVolume: 'BackgroundVolume',
      customerAccountId: 'CustomerAccountId',
      mixingEnabled: 'MixingEnabled',
      mixingTemplate: 'MixingTemplate',
      resourceId: 'ResourceId',
      ttsSpeed: 'TtsSpeed',
      ttsStyle: 'TtsStyle',
      ttsVolume: 'TtsVolume',
      voiceCode: 'VoiceCode',
      voiceType: 'VoiceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backgroundEnabled: 'boolean',
      backgroundSound: 'number',
      backgroundVolume: 'number',
      customerAccountId: 'number',
      mixingEnabled: 'boolean',
      mixingTemplate: 'number',
      resourceId: 'string',
      ttsSpeed: 'number',
      ttsStyle: 'string',
      ttsVolume: 'number',
      voiceCode: 'string',
      voiceType: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfig extends $dara.Model {
  /**
   * @remarks
   * The event configuration.
   */
  eventConfig?: QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfigEventConfig;
  /**
   * @remarks
   * The hang-up configuration.
   */
  hangupConfig?: QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfigHangupConfig;
  /**
   * @remarks
   * The opening remark.
   * 
   * @example
   * Hello, this is ******
   */
  prologue?: string;
  /**
   * @remarks
   * The URL of the audio file for the opening remark recording. This parameter has a value only when StartWordType is set to 1.
   * 
   * @example
   * /oss-file-key
   */
  recordingFile?: string;
  /**
   * @remarks
   * The type of the opening remark. Valid values:
   * - 0: Text.
   * - 1: Recording.
   * 
   * @example
   * 1
   */
  startWordType?: number;
  /**
   * @remarks
   * The agent transfer configuration.
   */
  transferConfig?: QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfigTransferConfig;
  /**
   * @remarks
   * The TTS configuration.
   */
  ttsConfig?: QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfigTtsConfig;
  /**
   * @remarks
   * The ID of the hot word vocabulary.
   * 
   * @example
   * afb2c43**********83e6df30551c11f7
   */
  vocabId?: string;
  static names(): { [key: string]: string } {
    return {
      eventConfig: 'EventConfig',
      hangupConfig: 'HangupConfig',
      prologue: 'Prologue',
      recordingFile: 'RecordingFile',
      startWordType: 'StartWordType',
      transferConfig: 'TransferConfig',
      ttsConfig: 'TtsConfig',
      vocabId: 'VocabId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventConfig: QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfigEventConfig,
      hangupConfig: QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfigHangupConfig,
      prologue: 'string',
      recordingFile: 'string',
      startWordType: 'number',
      transferConfig: QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfigTransferConfig,
      ttsConfig: QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfigTtsConfig,
      vocabId: 'string',
    };
  }

  validate() {
    if(this.eventConfig && typeof (this.eventConfig as any).validate === 'function') {
      (this.eventConfig as any).validate();
    }
    if(this.hangupConfig && typeof (this.hangupConfig as any).validate === 'function') {
      (this.hangupConfig as any).validate();
    }
    if(this.transferConfig && typeof (this.transferConfig as any).validate === 'function') {
      (this.transferConfig as any).validate();
    }
    if(this.ttsConfig && typeof (this.ttsConfig as any).validate === 'function') {
      (this.ttsConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataAgentDemandConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether AI-assisted building is used.
   * 
   * @example
   * false
   */
  aiGenerate?: boolean;
  /**
   * @remarks
   * The basic task configuration.
   * 
   * @example
   * Conduct product marketing and introduce advantages and features
   */
  basicTaskDescription?: string;
  /**
   * @remarks
   * The business scenario.
   * 
   * @example
   * 1
   */
  businessType?: number;
  /**
   * @remarks
   * The core objective.
   * 
   * @example
   * Sales lead conversion
   */
  coreTarget?: string;
  /**
   * @remarks
   * The system role.
   * 
   * @example
   * Sales
   */
  sysRole?: string;
  /**
   * @remarks
   * The user role.
   * 
   * @example
   * Potential customer
   */
  userRole?: string;
  static names(): { [key: string]: string } {
    return {
      aiGenerate: 'AiGenerate',
      basicTaskDescription: 'BasicTaskDescription',
      businessType: 'BusinessType',
      coreTarget: 'CoreTarget',
      sysRole: 'SysRole',
      userRole: 'UserRole',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aiGenerate: 'boolean',
      basicTaskDescription: 'string',
      businessType: 'number',
      coreTarget: 'string',
      sysRole: 'string',
      userRole: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataKnowledgeConfigKnowledgeIds extends $dara.Model {
  /**
   * @remarks
   * The ID of the knowledge base.
   * 
   * @example
   * 68
   */
  knowledgeId?: number;
  /**
   * @remarks
   * The name of the knowledge base.
   * 
   * @example
   * Product knowledge base
   */
  knowledgeName?: string;
  static names(): { [key: string]: string } {
    return {
      knowledgeId: 'KnowledgeId',
      knowledgeName: 'KnowledgeName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      knowledgeId: 'number',
      knowledgeName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataKnowledgeConfigRagConfig extends $dara.Model {
  /**
   * @remarks
   * The description of RAG retrieval.
   * 
   * @example
   * Knowledge base retrieval
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether RAG retrieval is enabled.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      enabled: 'Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      enabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataKnowledgeConfig extends $dara.Model {
  /**
   * @remarks
   * The knowledge base collection.
   */
  knowledgeIds?: QueryAiVoiceAgentDetailNewResponseBodyDataKnowledgeConfigKnowledgeIds[];
  /**
   * @remarks
   * The RAG configuration.
   */
  ragConfig?: QueryAiVoiceAgentDetailNewResponseBodyDataKnowledgeConfigRagConfig;
  static names(): { [key: string]: string } {
    return {
      knowledgeIds: 'KnowledgeIds',
      ragConfig: 'RagConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      knowledgeIds: { 'type': 'array', 'itemType': QueryAiVoiceAgentDetailNewResponseBodyDataKnowledgeConfigKnowledgeIds },
      ragConfig: QueryAiVoiceAgentDetailNewResponseBodyDataKnowledgeConfigRagConfig,
    };
  }

  validate() {
    if(Array.isArray(this.knowledgeIds)) {
      $dara.Model.validateArray(this.knowledgeIds);
    }
    if(this.ragConfig && typeof (this.ragConfig as any).validate === 'function') {
      (this.ragConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataPhoneTagConfigPhoneTagEnum extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * gender
   */
  description?: string;
  /**
   * @remarks
   * The ID of the tag.
   * 
   * @example
   * 123
   */
  id?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * male
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      id: 'Id',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      id: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataPhoneTagConfig extends $dara.Model {
  /**
   * @remarks
   * The ID of the call variable.
   * 
   * @example
   * 123
   */
  id?: string;
  /**
   * @remarks
   * The available values for the call variable tag.
   */
  phoneTagEnum?: QueryAiVoiceAgentDetailNewResponseBodyDataPhoneTagConfigPhoneTagEnum[];
  /**
   * @remarks
   * The key name of the call variable.
   * 
   * @example
   * gender
   */
  phoneTagKey?: string;
  /**
   * @remarks
   * The description of the call variable.
   * 
   * @example
   * User gender
   */
  phoneTagName?: string;
  /**
   * @remarks
   * Specifies whether the call variable is required.
   * 
   * @example
   * false
   */
  phoneTagRequired?: boolean;
  /**
   * @remarks
   * The source of the call variable.
   * 
   * @example
   * MANUAL_CREATE
   */
  phoneTagSource?: string;
  /**
   * @remarks
   * The type of the call variable. Valid values: TEXT: text type, ENUM: enumerable type.
   * 
   * @example
   * ENUM
   */
  phoneTagType?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      phoneTagEnum: 'PhoneTagEnum',
      phoneTagKey: 'PhoneTagKey',
      phoneTagName: 'PhoneTagName',
      phoneTagRequired: 'PhoneTagRequired',
      phoneTagSource: 'PhoneTagSource',
      phoneTagType: 'PhoneTagType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      phoneTagEnum: { 'type': 'array', 'itemType': QueryAiVoiceAgentDetailNewResponseBodyDataPhoneTagConfigPhoneTagEnum },
      phoneTagKey: 'string',
      phoneTagName: 'string',
      phoneTagRequired: 'boolean',
      phoneTagSource: 'string',
      phoneTagType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.phoneTagEnum)) {
      $dara.Model.validateArray(this.phoneTagEnum);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigCallResultTagConfigDefaultTag extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Tag description
   */
  desc?: string;
  /**
   * @remarks
   * The tag.
   * 
   * @example
   * Tag 1
   */
  tag?: string;
  static names(): { [key: string]: string } {
    return {
      desc: 'Desc',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      desc: 'string',
      tag: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigCallResultTagConfig extends $dara.Model {
  /**
   * @remarks
   * The default fallback tag information.
   */
  defaultTag?: QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigCallResultTagConfigDefaultTag;
  /**
   * @remarks
   * The mapping between call results and tags.
   */
  mappingTag?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      defaultTag: 'DefaultTag',
      mappingTag: 'MappingTag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultTag: QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigCallResultTagConfigDefaultTag,
      mappingTag: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(this.defaultTag && typeof (this.defaultTag as any).validate === 'function') {
      (this.defaultTag as any).validate();
    }
    if(this.mappingTag) {
      $dara.Model.validateMap(this.mappingTag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigMainPurposeMainPurposeEnum extends $dara.Model {
  /**
   * @remarks
   * The description of the valid value.
   * 
   * @example
   * Description of the tag value
   */
  description?: string;
  /**
   * @remarks
   * The unique ID of the tag.
   * 
   * @example
   * tag_12345
   */
  id?: string;
  /**
   * @remarks
   * The valid value.
   * 
   * @example
   * Tag value example
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      id: 'Id',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      id: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigMainPurpose extends $dara.Model {
  /**
   * @remarks
   * The ID of the main intent.
   * 
   * @example
   * 123
   */
  id?: string;
  /**
   * @remarks
   * The description of the main intent.
   * 
   * @example
   * Description of the main intent
   */
  mainPurposeDescription?: string;
  /**
   * @remarks
   * The valid values for the main intent.
   */
  mainPurposeEnum?: QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigMainPurposeMainPurposeEnum[];
  /**
   * @remarks
   * The name of the main intent.
   * 
   * @example
   * Customer inquiry handling
   */
  mainPurposeName?: string;
  /**
   * @remarks
   * The value type of the main intent. Valid values: TEXT: text type, ENUM: enumerable type.
   * 
   * @example
   * ENUM
   */
  mainPurposeType?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      mainPurposeDescription: 'MainPurposeDescription',
      mainPurposeEnum: 'MainPurposeEnum',
      mainPurposeName: 'MainPurposeName',
      mainPurposeType: 'MainPurposeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      mainPurposeDescription: 'string',
      mainPurposeEnum: { 'type': 'array', 'itemType': QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigMainPurposeMainPurposeEnum },
      mainPurposeName: 'string',
      mainPurposeType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.mainPurposeEnum)) {
      $dara.Model.validateArray(this.mainPurposeEnum);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigOutputTagConfigOutputTagEnum extends $dara.Model {
  /**
   * @remarks
   * The description of the tag.
   * 
   * @example
   * The user has a high willingness to purchase
   */
  description?: string;
  /**
   * @remarks
   * The ID of the tag.
   * 
   * @example
   * 10
   */
  id?: string;
  /**
   * @remarks
   * The enumeration value of the tag.
   * 
   * @example
   * High willingness
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      id: 'Id',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      id: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigOutputTagConfig extends $dara.Model {
  /**
   * @remarks
   * The ID of the output tag.
   * 
   * @example
   * 123
   */
  id?: string;
  /**
   * @remarks
   * The description of the output tag.
   * 
   * @example
   * User willingness to purchase the product
   */
  outputTagDescription?: string;
  /**
   * @remarks
   * The available options for the output tag.
   */
  outputTagEnum?: QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigOutputTagConfigOutputTagEnum[];
  /**
   * @remarks
   * The name of the output tag.
   * 
   * @example
   * Purchase willingness
   */
  outputTagName?: string;
  /**
   * @remarks
   * The value type of the output tag. Valid values: TEXT: text type, ENUM: enumerable type.
   * 
   * @example
   * ENUM
   */
  outputTagType?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      outputTagDescription: 'OutputTagDescription',
      outputTagEnum: 'OutputTagEnum',
      outputTagName: 'OutputTagName',
      outputTagType: 'OutputTagType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      outputTagDescription: 'string',
      outputTagEnum: { 'type': 'array', 'itemType': QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigOutputTagConfigOutputTagEnum },
      outputTagName: 'string',
      outputTagType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.outputTagEnum)) {
      $dara.Model.validateArray(this.outputTagEnum);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfig extends $dara.Model {
  /**
   * @remarks
   * The call result tag mapping configuration.
   */
  callResultTagConfig?: QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigCallResultTagConfig;
  /**
   * @remarks
   * The main intent.
   */
  mainPurpose?: QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigMainPurpose;
  /**
   * @remarks
   * The output tag configuration.
   */
  outputTagConfig?: QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigOutputTagConfig[];
  static names(): { [key: string]: string } {
    return {
      callResultTagConfig: 'CallResultTagConfig',
      mainPurpose: 'MainPurpose',
      outputTagConfig: 'OutputTagConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callResultTagConfig: QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigCallResultTagConfig,
      mainPurpose: QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigMainPurpose,
      outputTagConfig: { 'type': 'array', 'itemType': QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfigOutputTagConfig },
    };
  }

  validate() {
    if(this.callResultTagConfig && typeof (this.callResultTagConfig as any).validate === 'function') {
      (this.callResultTagConfig as any).validate();
    }
    if(this.mainPurpose && typeof (this.mainPurpose as any).validate === 'function') {
      (this.mainPurpose as any).validate();
    }
    if(Array.isArray(this.outputTagConfig)) {
      $dara.Model.validateArray(this.outputTagConfig);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The voice configuration for intelligent outbound calls.
   */
  agentCallConfig?: QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfig;
  /**
   * @remarks
   * The agent business requirement configuration.
   */
  agentDemandConfig?: QueryAiVoiceAgentDetailNewResponseBodyDataAgentDemandConfig;
  /**
   * @remarks
   * The description of the agent.
   * 
   * @example
   * Used for daily testing
   */
  agentDesc?: string;
  /**
   * @remarks
   * The agent ID.
   * 
   * @example
   * 3021893791
   */
  agentId?: number;
  /**
   * @remarks
   * The build mode. Valid values:
   * - 0: Prompt mode.
   * - 1: Dialog flow mode.
   * 
   * @example
   * 1
   */
  agentMode?: number;
  /**
   * @remarks
   * The name of the agent.
   * 
   * @example
   * Test agent
   */
  agentName?: string;
  /**
   * @remarks
   * The deployment status. Valid values:
   * - 0: Not in effect (NOT_EFFECT).
   * - 1: In effect (EFFECT).
   * 
   * @example
   * 1
   */
  branchDeployStatus?: number;
  /**
   * @remarks
   * The branch description.
   * 
   * @example
   * Default branch
   */
  branchDesc?: string;
  /**
   * @remarks
   * The branch ID.
   * 
   * @example
   * 18
   */
  branchId?: number;
  /**
   * @remarks
   * The branch name.
   * 
   * @example
   * Default version
   */
  branchName?: string;
  /**
   * @remarks
   * The knowledge base configuration.
   */
  knowledgeConfig?: QueryAiVoiceAgentDetailNewResponseBodyDataKnowledgeConfig;
  /**
   * @remarks
   * The call variable configuration.
   */
  phoneTagConfig?: QueryAiVoiceAgentDetailNewResponseBodyDataPhoneTagConfig[];
  /**
   * @remarks
   * The scenario.
   * 
   * @example
   * Individual customer lead conversion
   */
  scene?: string;
  /**
   * @remarks
   * The service direction.
   * 
   * @example
   * Sample value sample value
   */
  serviceDirection?: string;
  /**
   * @remarks
   * The call summary configuration.
   */
  summaryConfig?: QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfig;
  /**
   * @remarks
   * The version description.
   * 
   * @example
   * Test the first version
   */
  versionDesc?: string;
  /**
   * @remarks
   * The version ID.
   * 
   * @example
   * 89
   */
  versionId?: number;
  /**
   * @remarks
   * The version name.
   * 
   * @example
   * Test version 1
   */
  versionName?: string;
  /**
   * @remarks
   * The publish status of the version. Valid values: 0: unpublished, 1: published, 2: draft.
   * 
   * @example
   * 1
   */
  versionPublishStatus?: number;
  /**
   * @remarks
   * The last publish time of the version. Format: YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2024-01-15 10:30:00
   */
  versionPublishTime?: string;
  static names(): { [key: string]: string } {
    return {
      agentCallConfig: 'AgentCallConfig',
      agentDemandConfig: 'AgentDemandConfig',
      agentDesc: 'AgentDesc',
      agentId: 'AgentId',
      agentMode: 'AgentMode',
      agentName: 'AgentName',
      branchDeployStatus: 'BranchDeployStatus',
      branchDesc: 'BranchDesc',
      branchId: 'BranchId',
      branchName: 'BranchName',
      knowledgeConfig: 'KnowledgeConfig',
      phoneTagConfig: 'PhoneTagConfig',
      scene: 'Scene',
      serviceDirection: 'ServiceDirection',
      summaryConfig: 'SummaryConfig',
      versionDesc: 'VersionDesc',
      versionId: 'VersionId',
      versionName: 'VersionName',
      versionPublishStatus: 'VersionPublishStatus',
      versionPublishTime: 'VersionPublishTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentCallConfig: QueryAiVoiceAgentDetailNewResponseBodyDataAgentCallConfig,
      agentDemandConfig: QueryAiVoiceAgentDetailNewResponseBodyDataAgentDemandConfig,
      agentDesc: 'string',
      agentId: 'number',
      agentMode: 'number',
      agentName: 'string',
      branchDeployStatus: 'number',
      branchDesc: 'string',
      branchId: 'number',
      branchName: 'string',
      knowledgeConfig: QueryAiVoiceAgentDetailNewResponseBodyDataKnowledgeConfig,
      phoneTagConfig: { 'type': 'array', 'itemType': QueryAiVoiceAgentDetailNewResponseBodyDataPhoneTagConfig },
      scene: 'string',
      serviceDirection: 'string',
      summaryConfig: QueryAiVoiceAgentDetailNewResponseBodyDataSummaryConfig,
      versionDesc: 'string',
      versionId: 'number',
      versionName: 'string',
      versionPublishStatus: 'number',
      versionPublishTime: 'string',
    };
  }

  validate() {
    if(this.agentCallConfig && typeof (this.agentCallConfig as any).validate === 'function') {
      (this.agentCallConfig as any).validate();
    }
    if(this.agentDemandConfig && typeof (this.agentDemandConfig as any).validate === 'function') {
      (this.agentDemandConfig as any).validate();
    }
    if(this.knowledgeConfig && typeof (this.knowledgeConfig as any).validate === 'function') {
      (this.knowledgeConfig as any).validate();
    }
    if(Array.isArray(this.phoneTagConfig)) {
      $dara.Model.validateArray(this.phoneTagConfig);
    }
    if(this.summaryConfig && typeof (this.summaryConfig as any).validate === 'function') {
      (this.summaryConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAiVoiceAgentDetailNewResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed reason for access denial.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The agent details data.
   */
  data?: QueryAiVoiceAgentDetailNewResponseBodyData;
  /**
   * @remarks
   * The status code description.
   * 
   * @example
   * Success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 742C9243-2870-B8D6-0C68-C12345AABBCC0
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the API call is successful. Valid values:
   * - **true**: Successful.
   * - **false**: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: QueryAiVoiceAgentDetailNewResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

