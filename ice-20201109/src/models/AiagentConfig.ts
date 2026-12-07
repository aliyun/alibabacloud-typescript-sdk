// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class AIAgentConfigAmbientSoundConfig extends $dara.Model {
  /**
   * @remarks
   * The ID of the ambient sound resource. You can obtain the ID from the advanced settings of the agent configuration in the console.
   * 
   * @example
   * f67901c595834************
   */
  resourceId?: string;
  /**
   * @remarks
   * The volume of the background sound during the call. Valid values: 0 to 100. A value of 0 indicates that the background sound is disabled.
   * 
   * @example
   * 50
   */
  volume?: number;
  static names(): { [key: string]: string } {
    return {
      resourceId: 'ResourceId',
      volume: 'Volume',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceId: 'string',
      volume: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigAsrConfig extends $dara.Model {
  /**
   * @remarks
   * The ASR context enhancement.
   * 
   * @example
   * [{"role":"user","content":[{"type":"input_text","text":"Alibaba Cloud, Qwen, Qwen-Audio"}]},{"role":"assistant","content":[{"type":"text","text":"Okay, I will incorporate these terms into our conversation."}]}]
   */
  asrContext?: string;
  /**
   * @remarks
   * The ASR hot word list. The list supports a maximum of 128 hot words.
   */
  asrHotWords?: string[];
  /**
   * @remarks
   * The ASR language ID. Valid values:
   * 
   * - zh_mandarin: Chinese.
   * 
   * - en: English.
   * 
   * - zh_en: Mixed Chinese and English.
   * 
   * - es: Spanish.
   * 
   * - jp: Japanese.
   * 
   * @example
   * zh_mandarin
   */
  asrLanguageId?: string;
  /**
   * @remarks
   * The silence duration threshold for speech segmentation. Silence exceeding this threshold is considered a pause. Valid values: 200 to 1200. Unit: milliseconds. Default value: 400.
   * 
   * @example
   * 400
   */
  asrMaxSilence?: number;
  /**
   * @remarks
   * The instance-level real-time hot words and their weights for ASR.
   * 
   * @example
   * {"Qwen":4,"Qwen-Audio":5,"Alibaba Cloud Speech Lab":50}
   */
  asrVocabulary?: string;
  /**
   * @remarks
   * The pass-through parameters for the proprietary ASR integration.
   * 
   * @example
   * mode=fast&sample=16000&format=wav
   */
  customParams?: string;
  /**
   * @remarks
   * The minimum duration threshold for voice activity detection, used to control the sensitivity of interruptions. A value of 0 disables this feature. Valid values: 200 to 2000. Unit: milliseconds. Common values: 200 to 500, which correspond to 1 to 4 words. Default value: empty (does not take effect).
   * 
   * @example
   * 300
   */
  vadDuration?: number;
  /**
   * @remarks
   * The interruption threshold parameter. Valid values: 0 to 11. Default value: 11.
   * 
   * - 0: Disables the voice activity detection (VAD) feature.
   * - 1 to 10: A higher value indicates that it is more difficult to interrupt the agent.
   * - 11: Significantly different from previous values, providing lower voice damage during pre-processing and stronger anti-interference capability.
   * 
   * @example
   * 11
   */
  vadLevel?: number;
  /**
   * @remarks
   * The near-field or far-field VAD model for speech recognition. If not specified, the default value `far_field_meeting_16k` is used. The value is case-sensitive and cannot contain leading or trailing spaces.
   * * near_meeting_16k
   * * far_field_meeting_16k
   * 
   * @example
   * far_field_meeting_16k
   */
  vadModel?: string;
  static names(): { [key: string]: string } {
    return {
      asrContext: 'AsrContext',
      asrHotWords: 'AsrHotWords',
      asrLanguageId: 'AsrLanguageId',
      asrMaxSilence: 'AsrMaxSilence',
      asrVocabulary: 'AsrVocabulary',
      customParams: 'CustomParams',
      vadDuration: 'VadDuration',
      vadLevel: 'VadLevel',
      vadModel: 'VadModel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asrContext: 'string',
      asrHotWords: { 'type': 'array', 'itemType': 'string' },
      asrLanguageId: 'string',
      asrMaxSilence: 'number',
      asrVocabulary: 'string',
      customParams: 'string',
      vadDuration: 'number',
      vadLevel: 'number',
      vadModel: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.asrHotWords)) {
      $dara.Model.validateArray(this.asrHotWords);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigAutoSpeechConfigLlmPendingMessages extends $dara.Model {
  /**
   * @remarks
   * The selection probability of the prompt. Valid values: 0 to 1, which corresponds to 0% to 100%.
   * 
   * @example
   * 0.5
   */
  probability?: number;
  /**
   * @remarks
   * The text of the inquiry prompt. Maximum length: 100 characters.
   * 
   * @example
   * Just a moment
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      probability: 'Probability',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      probability: 'number',
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigAutoSpeechConfigLlmPending extends $dara.Model {
  /**
   * @remarks
   * The collection of inquiry prompts. A maximum of 10 prompts are supported. Each prompt can be up to 100 characters in length. The sum of probabilities must be 100%.
   */
  messages?: AIAgentConfigAutoSpeechConfigLlmPendingMessages[];
  /**
   * @remarks
   * The mode for selecting a soothing message from LlmPending.Messages to broadcast while waiting for the agent to reply. Valid values:
   * - ai_select: The AI selects the most appropriate message from Messages based on the current conversation. This mode does not check whether the sum of Probability values is 1, but WaitTime must not be less than 800 milliseconds. This is the default value.
   * - probability: A message is randomly selected based on the Probability weight of each message. The sum of all Probability values must be exactly 1.0.
   * 
   * @example
   * ai_select
   */
  mode?: string;
  /**
   * @remarks
   * The wait time threshold for LLM responses. A broadcast prompt is triggered when the wait time exceeds this threshold. This parameter is required. Unit: milliseconds. Valid values: 500 to 10000. Set this parameter based on the actual usage of the LLM.
   * 
   * @example
   * 3000
   */
  waitTime?: number;
  static names(): { [key: string]: string } {
    return {
      messages: 'Messages',
      mode: 'Mode',
      waitTime: 'WaitTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      messages: { 'type': 'array', 'itemType': AIAgentConfigAutoSpeechConfigLlmPendingMessages },
      mode: 'string',
      waitTime: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigAutoSpeechConfigUserIdleMessages extends $dara.Model {
  /**
   * @remarks
   * The selection probability of the prompt. Valid values: 0 to 1, which corresponds to 0% to 100%.
   * 
   * @example
   * 0.5
   */
  probability?: number;
  /**
   * @remarks
   * The text of the inquiry prompt. Maximum length: 100 characters.
   * 
   * @example
   * Are you still there?
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      probability: 'Probability',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      probability: 'number',
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigAutoSpeechConfigUserIdle extends $dara.Model {
  /**
   * @remarks
   * The closing remark played before hanging up due to prolonged user unresponsiveness. Maximum length: 200 characters.
   * 
   * @example
   * I\"m hanging up, bye
   */
  hangupEndWord?: string;
  /**
   * @remarks
   * The maximum number of inquiries. Valid values: 0 to 10. This parameter is required. If the number of inquiries exceeds this value, no more inquiries are triggered and the call is disconnected.
   * 
   * @example
   * 5
   */
  maxRepeats?: number;
  /**
   * @remarks
   * The collection of inquiry prompts. A maximum of 10 prompts are supported. Each prompt can be up to 100 characters in length. The sum of probabilities must be 100%.
   */
  messages?: AIAgentConfigAutoSpeechConfigUserIdleMessages[];
  /**
   * @remarks
   * The silence duration threshold. Unit: milliseconds. This parameter is required. An inquiry is triggered when the silence duration exceeds this threshold. Valid values: 5000 to 600000.
   * 
   * @example
   * 5000
   */
  waitTime?: number;
  static names(): { [key: string]: string } {
    return {
      hangupEndWord: 'HangupEndWord',
      maxRepeats: 'MaxRepeats',
      messages: 'Messages',
      waitTime: 'WaitTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hangupEndWord: 'string',
      maxRepeats: 'number',
      messages: { 'type': 'array', 'itemType': AIAgentConfigAutoSpeechConfigUserIdleMessages },
      waitTime: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigAutoSpeechConfig extends $dara.Model {
  /**
   * @remarks
   * The broadcast configuration for LLM response delays.
   */
  llmPending?: AIAgentConfigAutoSpeechConfigLlmPending;
  /**
   * @remarks
   * The inquiry broadcast configuration for prolonged user silence.
   */
  userIdle?: AIAgentConfigAutoSpeechConfigUserIdle;
  static names(): { [key: string]: string } {
    return {
      llmPending: 'LlmPending',
      userIdle: 'UserIdle',
    };
  }

  static types(): { [key: string]: any } {
    return {
      llmPending: AIAgentConfigAutoSpeechConfigLlmPending,
      userIdle: AIAgentConfigAutoSpeechConfigUserIdle,
    };
  }

  validate() {
    if(this.llmPending && typeof (this.llmPending as any).validate === 'function') {
      (this.llmPending as any).validate();
    }
    if(this.userIdle && typeof (this.userIdle as any).validate === 'function') {
      (this.userIdle as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigAvatarConfig extends $dara.Model {
  /**
   * @remarks
   * The model ID of the digital human.
   * 
   * @example
   * 5257
   */
  avatarId?: string;
  /**
   * @remarks
   * The resolution of the digital human video stream. The value must be strictly lowercase and must be passed together with `AvatarId`. Valid values:
   * * 360p
   * * 480p
   * * 720p
   * * 1080p
   * 
   * @example
   * 1080p
   */
  resolution?: string;
  /**
   * @remarks
   * The digital human template ID, used to specify the template used when the digital human starts. The template is provided by the digital human service provider, and the validity of the value is also verified by the provider.
   * 
   * @example
   * tpl-9527
   */
  templateId?: string;
  static names(): { [key: string]: string } {
    return {
      avatarId: 'AvatarId',
      resolution: 'Resolution',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      avatarId: 'string',
      resolution: 'string',
      templateId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigBackChannelingConfigWords extends $dara.Model {
  /**
   * @remarks
   * The trigger probability of the phrase. Valid values: 0.0 to 1.0. This parameter is required.
   * 
   * @example
   * 0.3
   */
  probability?: number;
  /**
   * @remarks
   * The text of the phrase. Maximum length: 20 characters. Multiple languages are supported. This parameter is required.
   * 
   * @example
   * ok
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      probability: 'Probability',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      probability: 'number',
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigBackChannelingConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the backchanneling feature. This parameter is required. Valid values: true and false.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The trigger probability of the feature. Valid values: 0.0 to 1.0. This parameter is required.
   * 
   * @example
   * 0.5
   */
  probability?: number;
  /**
   * @remarks
   * The trigger point for backchanneling. Valid values:
   * - pause_detected: A short pause in speech is detected.
   * 
   * @example
   * pause_detected
   */
  triggerStage?: string;
  /**
   * @remarks
   * The collection of backchanneling phrases. A maximum of 10 phrases are supported. Each phrase can be up to 20 characters in length. The sum of probabilities must be 1.0.
   */
  words?: AIAgentConfigBackChannelingConfigWords[];
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      probability: 'Probability',
      triggerStage: 'TriggerStage',
      words: 'Words',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      probability: 'number',
      triggerStage: 'string',
      words: { 'type': 'array', 'itemType': AIAgentConfigBackChannelingConfigWords },
    };
  }

  validate() {
    if(Array.isArray(this.words)) {
      $dara.Model.validateArray(this.words);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigBackChannelingConfigsWords extends $dara.Model {
  /**
   * @remarks
   * The trigger probability of the phrase. Valid values: 0.0 to 1.0. This parameter is required.
   * 
   * @example
   * 0.3
   */
  probability?: number;
  /**
   * @remarks
   * The text of the phrase. Maximum length: 20 characters. Multiple languages are supported. This parameter is required.
   * 
   * @example
   * ok
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      probability: 'Probability',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      probability: 'number',
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigBackChannelingConfigs extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the backchanneling feature. This parameter is required. Valid values: true and false.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The trigger probability of the feature. Valid values: 0.0 to 1.0. This parameter is required.
   * 
   * @example
   * 0.5
   */
  probability?: number;
  /**
   * @remarks
   * The trigger point for backchanneling. Valid values:
   * - pause_detected: A short pause in speech is detected.
   * 
   * @example
   * pause_detected
   */
  triggerStage?: string;
  /**
   * @remarks
   * The collection of backchanneling phrases. A maximum of 10 phrases are supported. Each phrase can be up to 20 characters in length. The sum of probabilities must be 1.0.
   */
  words?: AIAgentConfigBackChannelingConfigsWords[];
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      probability: 'Probability',
      triggerStage: 'TriggerStage',
      words: 'Words',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      probability: 'number',
      triggerStage: 'string',
      words: { 'type': 'array', 'itemType': AIAgentConfigBackChannelingConfigsWords },
    };
  }

  validate() {
    if(Array.isArray(this.words)) {
      $dara.Model.validateArray(this.words);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigInterruptConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to support voice interruption. Default value: true.
   * 
   * @example
   * true
   */
  enableVoiceInterrupt?: boolean;
  /**
   * @remarks
   * The list of specific words or phrases that trigger conversation interruption.
   */
  interruptWords?: string[];
  /**
   * @remarks
   * Specifies whether to retain the interruption words and send them to the LLM. Default value: discard.
   * 
   * > Example: If the interruption word is "wait", the sentence "wait how is the weather today" becomes "how is the weather today" after the interruption word is discarded and sent to the LLM.
   * 
   * @example
   * true
   */
  keepInterruptWordsForLLM?: boolean;
  /**
   * @remarks
   * The ASR processing policy in <No Interrupting> mode.
   * 
   * - cache: Caches the ASR text. After the current turn ends, the cached ASR text is processed together in the next turn.
   * 
   * - discard: Directly discards the ASR text.
   * 
   * Default value: cache.
   * 
   * @example
   * cache
   */
  noInterruptMode?: string;
  static names(): { [key: string]: string } {
    return {
      enableVoiceInterrupt: 'EnableVoiceInterrupt',
      interruptWords: 'InterruptWords',
      keepInterruptWordsForLLM: 'KeepInterruptWordsForLLM',
      noInterruptMode: 'NoInterruptMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableVoiceInterrupt: 'boolean',
      interruptWords: { 'type': 'array', 'itemType': 'string' },
      keepInterruptWordsForLLM: 'boolean',
      noInterruptMode: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.interruptWords)) {
      $dara.Model.validateArray(this.interruptWords);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigLlmConfigFunctionMap extends $dara.Model {
  /**
   * @remarks
   * The name of the built-in feature provided by the Alibaba Cloud agent system. Currently, only hangup (hang up the call) is supported.
   * 
   * @example
   * hangup
   */
  function?: string;
  /**
   * @remarks
   * The name of the LLM function that corresponds to this feature. This name is user-defined and used to call the corresponding feature in the LLM. For user-defined LLM protocols, refer to [LLM standard API](https://help.aliyun.com/document_detail/2839094.html).
   * 
   * @example
   * hangup
   */
  matchFunction?: string;
  static names(): { [key: string]: string } {
    return {
      function: 'Function',
      matchFunction: 'MatchFunction',
    };
  }

  static types(): { [key: string]: any } {
    return {
      function: 'string',
      matchFunction: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigLlmConfigLlmHistory extends $dara.Model {
  /**
   * @remarks
   * The actual text content of the conversation, which records the specific expression or response of the role in the conversation.
   * 
   * @example
   * hello
   */
  content?: string;
  /**
   * @remarks
   * The role of the conversation participant. Valid values:
   * 
   * - user: User
   * 
   * - assistant: Assistant
   * 
   * - system: System
   * 
   * - function: Function
   * 
   * - plugin: Plugin
   * 
   * - tool: Tool
   * 
   * @example
   * user
   */
  role?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      role: 'Role',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      role: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigLlmConfig extends $dara.Model {
  /**
   * @remarks
   * The parameters for Alibaba Cloud Model Studio Application Center. The type is a JSON string. For the parameter format, refer to:
   * [Alibaba Cloud Model Studio Application Center parameters](https://help.aliyun.com/document_detail/2858132.html)
   * 
   * @example
   * "{\"biz_params\":{\"user_defined_params\":{\"your_plugin_id\":{\"article_index\":2}}},\"memory_id\":\"your_memory_id\",\"image_list\":[\"https://your_image_url\"],\"rag_options\":{\"pipeline_ids\":[\"your_id\"],\"file_ids\":[\"DocumentID1\",\"DocumentID2\"],\"metadata_filter\":{\"name\":\"ZhangSan\"},\"structured_filter\":{\"key1\":\"value1\",\"key2\":\"value2\"},\"tags\":[\"Tag1\",\"Tag2\"]}}"
   */
  bailianAppParams?: string;
  /**
   * @remarks
   * The function mapping list, used to map agent capabilities to LLM functions. Currently, only function calling with user-defined OpenAI-compatible LLMs is supported.
   */
  functionMap?: AIAgentConfigLlmConfigFunctionMap[];
  /**
   * @remarks
   * Specifies whether to keep the LLM message history consistent with the TTS playback content. Default value: false. When enabled, the saved LLM messages match the TTS playback content.
   * 
   * > In the LLM message history, when the user interrupts the agent, the next message sent to the LLM will include the `<ims_agent_interrupted>` tag inserted at the interruption point. Example:
   * 
   * ```
   * [
   *   {"role": "user", "content": "Tell me a story."},
   *   {"role": "assistant", "content": "Sure, let me tell you a story about the Romance of the Three Kingdoms. Do<ims_agent_interrupted> you want to listen?"},
   *   {"role": "user", "content": "Tell me another one."}
   * ]
   * ```
   * 
   * @example
   * false
   */
  historySyncWithTTS?: boolean;
  /**
   * @remarks
   * Specifies whether to send the complete LLM response to the client after the LLM finishes generating the response. Enabling this feature does not affect the streaming generation of subtitles.
   * 
   * @example
   * true
   */
  llmCompleteReply?: boolean;
  /**
   * @remarks
   * The LLM or MLLM historical conversation context.
   */
  llmHistory?: AIAgentConfigLlmConfigLlmHistory[];
  /**
   * @remarks
   * The maximum number of retained turns for the LLM or MLLM historical conversation context. Default value: 10.
   * 
   * @example
   * 10
   */
  llmHistoryLimit?: number;
  /**
   * @remarks
   * The system prompt for the LLM after the call starts.
   * 
   * @example
   * You are the 1 friendly and helpful assistant, focused on providing accurate information and advice to users.
   */
  llmSystemPrompt?: string;
  /**
   * @remarks
   * The additional query parameters for the OpenAI-compatible LLM. Parameters must be in the key=value format. Multiple parameters are connected with an ampersand (&). All values must be of the string type.
   * 
   * @example
   * api-version=2024-02-01&api-key=sk-xxx
   */
  openAIExtraQuery?: string;
  /**
   * @remarks
   * The maximum delay time for text output in milliseconds. If this time is exceeded, the cached text is forcibly output. Valid values: 1000 to 10000. A value of 0 or empty indicates no limit. Default value: empty.
   * 
   * @example
   * 2000
   */
  outputMaxDelay?: number;
  /**
   * @remarks
   * The minimum length of text output in characters. Text shorter than this length is cached and waiting for concatenation. Valid values: 0 to 100. A value of 0 or empty indicates no limit. Default value: empty.
   * 
   * @example
   * 5
   */
  outputMinLength?: number;
  static names(): { [key: string]: string } {
    return {
      bailianAppParams: 'BailianAppParams',
      functionMap: 'FunctionMap',
      historySyncWithTTS: 'HistorySyncWithTTS',
      llmCompleteReply: 'LlmCompleteReply',
      llmHistory: 'LlmHistory',
      llmHistoryLimit: 'LlmHistoryLimit',
      llmSystemPrompt: 'LlmSystemPrompt',
      openAIExtraQuery: 'OpenAIExtraQuery',
      outputMaxDelay: 'OutputMaxDelay',
      outputMinLength: 'OutputMinLength',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bailianAppParams: 'string',
      functionMap: { 'type': 'array', 'itemType': AIAgentConfigLlmConfigFunctionMap },
      historySyncWithTTS: 'boolean',
      llmCompleteReply: 'boolean',
      llmHistory: { 'type': 'array', 'itemType': AIAgentConfigLlmConfigLlmHistory },
      llmHistoryLimit: 'number',
      llmSystemPrompt: 'string',
      openAIExtraQuery: 'string',
      outputMaxDelay: 'number',
      outputMinLength: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.functionMap)) {
      $dara.Model.validateArray(this.functionMap);
    }
    if(Array.isArray(this.llmHistory)) {
      $dara.Model.validateArray(this.llmHistory);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigTransferCallConfig extends $dara.Model {
  /**
   * @remarks
   * The default callee number. This is a backup number. You must still explicitly specify the callee number when you call the transfer operation.
   * 
   * @example
   * 0571xxxxxxx
   */
  calledNumber?: string;
  /**
   * @remarks
   * The caller number used for call transfers. Configuring this parameter enables the RTC call transfer capability. If this parameter is not configured, the behavior remains the same as before the modification.
   * 
   * @example
   * 0571xxxxxxx
   */
  callerNumber?: string;
  /**
   * @remarks
   * Specifies whether to perform real-time speech recognition for both parties (the RTC user and the transferred phone user) after the transfer is connected. When enabled, the recognition results are pushed to the client as subtitles through the RTC message channel and written to the call record. Valid values:
   * - true: Enabled. This is the default value.
   * - false: Disabled. Subtitles and call records are not generated during the transfer.
   * 
   * @example
   * false
   */
  forwardTranscriptionEnabled?: boolean;
  /**
   * @remarks
   * The custom SIP egress gateway address. This parameter is required only when Type is set to 1.
   * 
   * @example
   * sip.example.com:5060
   */
  sipDomain?: string;
  /**
   * @remarks
   * The line type. Valid values:
   * - 0: Alibaba Cloud communication line. This is the default value.
   * - 1: Custom SIP line.
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      calledNumber: 'CalledNumber',
      callerNumber: 'CallerNumber',
      forwardTranscriptionEnabled: 'ForwardTranscriptionEnabled',
      sipDomain: 'SipDomain',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      calledNumber: 'string',
      callerNumber: 'string',
      forwardTranscriptionEnabled: 'boolean',
      sipDomain: 'string',
      type: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigTtsConfigPronunciationRules extends $dara.Model {
  /**
   * @remarks
   * The target pronunciation. The length must be less than 10 characters. It must consist of Chinese characters and cannot contain spaces.
   * 
   * @example
   * 110
   */
  pronunciation?: string;
  /**
   * @remarks
   * The specific pronunciation rule type.
   * Valid values:
   * 
   * - replacement: Directly replaces the Word with the Pronunciation.
   * 
   * @example
   * replacement
   */
  type?: string;
  /**
   * @remarks
   * The word to be replaced. The length must be less than 10 characters. It must consist of Chinese characters and cannot contain spaces.
   * 
   * @example
   * 110
   */
  word?: string;
  static names(): { [key: string]: string } {
    return {
      pronunciation: 'Pronunciation',
      type: 'Type',
      word: 'Word',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pronunciation: 'string',
      type: 'string',
      word: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigTtsConfig extends $dara.Model {
  /**
   * @remarks
   * The emotion. Currently, only minimax is supported. minimax supports the following 7 emotions:
   * 
   * - happy: Happy
   * - sad: Sad
   * - angry: Angry
   * - fearful: Fearful
   * - disgusted: Disgusted
   * - surprised: Surprised
   * - calm: Neutral
   * 
   * @example
   * happy
   */
  emotion?: string;
  /**
   * @remarks
   * The TTS pronunciation correction and text replacement.
   * 
   * @example
   * {"pronunciation":[{"weather":"wea-ther"}],"replace":[{"today":"toda"}]}
   */
  hotFix?: string;
  /**
   * @remarks
   * The TTS natural language instruction control.
   * 
   * @example
   * Please use a gentle and friendly female voice, and speak at a slightly slower pace
   */
  instruction?: string;
  /**
   * @remarks
   * The language ID. Currently, only minimax is supported. Default value: empty. This parameter enhances the recognition capability for specified minority languages and dialects, improving voice performance in those scenarios. If the specific minority language is unknown, you can set this parameter to "auto", and the model will automatically determine the language. Valid values:
   * <details>
   * <summary>Supported languages</summary>
   * 
   * - Chinese: Chinese
   * - Chinese,Yue: Cantonese
   * - English: English
   * - Arabic: Arabic
   * - Russian: Russian
   * - Spanish: Spanish
   * - French: French
   * - Portuguese: Portuguese
   * - German: German
   * - Turkish: Turkish
   * - Dutch: Dutch
   * - Ukrainian: Ukrainian
   * - Vietnamese: Vietnamese
   * - Indonesian: Indonesian
   * - Japanese: Japanese
   * - Italian: Italian
   * - Korean: Korean
   * - Thai: Thai
   * - Polish: Polish
   * - Romanian: Romanian
   * - Greek: Greek
   * - Czech: Czech
   * - Finnish: Finnish
   * - Hindi: Hindi
   * - auto: Automatic detection
   * </details>
   * 
   * @example
   * Chinese
   */
  languageId?: string;
  /**
   * @remarks
   * The TTS model ID. Currently, only minimax is supported. Valid values:
   * speech-01-turbo and speech-02-turbo.
   * 
   * @example
   * speech-01-turbo
   */
  modelId?: string;
  /**
   * @remarks
   * The TTS pronunciation rules. The array length cannot exceed 20. The rules are executed in sequence.
   */
  pronunciationRules?: AIAgentConfigTtsConfigPronunciationRules[];
  /**
   * @remarks
   * The speech rate. Supported on all platforms.
   * For cosyvoice, the default value is 1.0, and the valid range is 0.5 to 2.0.
   * For minimax, the default value is 1.0, and the valid range is 0.5 to 2.0.
   * 
   * @example
   * 1.0
   */
  speechRate?: number;
  /**
   * @remarks
   * The voice ID. Changes take effect in the next sentence. If not specified, the voice ID configured in the agent template is used. This parameter applies only to preset TTS. Maximum length: 64 characters. For valid values, refer to [Intelligent speech effect examples](https://help.aliyun.com/document_detail/449563.html).
   * 
   * @example
   * longcheng_v2
   */
  voiceId?: string;
  /**
   * @remarks
   * The list of available voices.
   */
  voiceIdList?: string[];
  static names(): { [key: string]: string } {
    return {
      emotion: 'Emotion',
      hotFix: 'HotFix',
      instruction: 'Instruction',
      languageId: 'LanguageId',
      modelId: 'ModelId',
      pronunciationRules: 'PronunciationRules',
      speechRate: 'SpeechRate',
      voiceId: 'VoiceId',
      voiceIdList: 'VoiceIdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      emotion: 'string',
      hotFix: 'string',
      instruction: 'string',
      languageId: 'string',
      modelId: 'string',
      pronunciationRules: { 'type': 'array', 'itemType': AIAgentConfigTtsConfigPronunciationRules },
      speechRate: 'number',
      voiceId: 'string',
      voiceIdList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.pronunciationRules)) {
      $dara.Model.validateArray(this.pronunciationRules);
    }
    if(Array.isArray(this.voiceIdList)) {
      $dara.Model.validateArray(this.voiceIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigTurnDetectionConfig extends $dara.Model {
  /**
   * @remarks
   * The eagerness level. This parameter takes effect only in Semantic mode. It controls how quickly the AI starts responding after detecting a pause:
   * - "Low": Patient waiting, with a maximum waiting time of 6 seconds, reducing the risk of being interrupted.
   * - "Medium": Balanced waiting, with a maximum waiting time of 4 seconds, suitable for most scenarios.
   * - "High": Fast response, with a maximum waiting time of 2 seconds, improving speed but potentially increasing the risk of false cuts.
   * 
   * Default value: empty.
   * 
   * @example
   * High
   */
  eagerness?: string;
  /**
   * @remarks
   * The turn detection mode.
   * 
   * - Normal (default): Normal mode, which does not use AI to determine semantics.
   * 
   * - Semantic: Semantic mode, which uses AI to determine whether the user has finished speaking based on the context semantics.
   * 
   * @example
   * Semantic
   */
  mode?: string;
  /**
   * @remarks
   * The pause determination time in AI mode. Unit: milliseconds. Default value: -1.
   * 
   * - -1: AI automatically determines the appropriate waiting time.
   * 
   * - 0 to 10000: Custom waiting time. We recommend setting it to 0 to 1500 milliseconds.
   * 
   * > This parameter is invalid in Normal mode.
   * 
   * @example
   * -1
   */
  semanticWaitDuration?: number;
  /**
   * @remarks
   * The list of keywords used to determine the end of a user\"s turn.
   */
  turnEndWords?: string[];
  static names(): { [key: string]: string } {
    return {
      eagerness: 'Eagerness',
      mode: 'Mode',
      semanticWaitDuration: 'SemanticWaitDuration',
      turnEndWords: 'TurnEndWords',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eagerness: 'string',
      mode: 'string',
      semanticWaitDuration: 'number',
      turnEndWords: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.turnEndWords)) {
      $dara.Model.validateArray(this.turnEndWords);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigVcrConfigEquipment extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable prohibited device detection. Default value: false.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class AIAgentConfigVcrConfigHeadMotion extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable head motion recognition. Default value: false.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class AIAgentConfigVcrConfigInvalidFrameMotion extends $dara.Model {
  /**
   * @remarks
   * The delay for sending an invalid frame detection notification. After this parameter is set, the notification is triggered only after an invalid frame lasts for the specified duration. Unit: milliseconds. Default value: null. If this parameter is left empty, the configuration in the console is used during the call. Valid values: 200 to 5000.
   * 
   * @example
   * 3000
   */
  callbackDelay?: number;
  /**
   * @remarks
   * Specifies whether to enable invalid frame detection.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      callbackDelay: 'CallbackDelay',
      enabled: 'Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callbackDelay: 'number',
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

export class AIAgentConfigVcrConfigLookAway extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable look-away detection. Default value: false.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class AIAgentConfigVcrConfigPeopleCount extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable people counting. Default value: false.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class AIAgentConfigVcrConfigStillFrameMotion extends $dara.Model {
  /**
   * @remarks
   * The delay for sending a still frame detection notification. After this parameter is set, the notification is triggered only after a still frame lasts for the specified duration. Unit: milliseconds. Default value: null. If this parameter is left empty, the configuration in the console is used during the call. Valid values: 200 to 5000.
   * 
   * @example
   * 3000
   */
  callbackDelay?: number;
  /**
   * @remarks
   * Specifies whether to enable still frame detection. Default value: false.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      callbackDelay: 'CallbackDelay',
      enabled: 'Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callbackDelay: 'number',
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

export class AIAgentConfigVcrConfig extends $dara.Model {
  /**
   * @remarks
   * The device recognition configuration.
   */
  equipment?: AIAgentConfigVcrConfigEquipment;
  /**
   * @remarks
   * The head motion recognition configuration.
   */
  headMotion?: AIAgentConfigVcrConfigHeadMotion;
  /**
   * @remarks
   * The invalid frame detection parameter settings.
   */
  invalidFrameMotion?: AIAgentConfigVcrConfigInvalidFrameMotion;
  /**
   * @remarks
   * The look-away detection configuration.
   */
  lookAway?: AIAgentConfigVcrConfigLookAway;
  /**
   * @remarks
   * The people counting configuration.
   */
  peopleCount?: AIAgentConfigVcrConfigPeopleCount;
  /**
   * @remarks
   * The still frame detection configuration.
   */
  stillFrameMotion?: AIAgentConfigVcrConfigStillFrameMotion;
  static names(): { [key: string]: string } {
    return {
      equipment: 'Equipment',
      headMotion: 'HeadMotion',
      invalidFrameMotion: 'InvalidFrameMotion',
      lookAway: 'LookAway',
      peopleCount: 'PeopleCount',
      stillFrameMotion: 'StillFrameMotion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      equipment: AIAgentConfigVcrConfigEquipment,
      headMotion: AIAgentConfigVcrConfigHeadMotion,
      invalidFrameMotion: AIAgentConfigVcrConfigInvalidFrameMotion,
      lookAway: AIAgentConfigVcrConfigLookAway,
      peopleCount: AIAgentConfigVcrConfigPeopleCount,
      stillFrameMotion: AIAgentConfigVcrConfigStillFrameMotion,
    };
  }

  validate() {
    if(this.equipment && typeof (this.equipment as any).validate === 'function') {
      (this.equipment as any).validate();
    }
    if(this.headMotion && typeof (this.headMotion as any).validate === 'function') {
      (this.headMotion as any).validate();
    }
    if(this.invalidFrameMotion && typeof (this.invalidFrameMotion as any).validate === 'function') {
      (this.invalidFrameMotion as any).validate();
    }
    if(this.lookAway && typeof (this.lookAway as any).validate === 'function') {
      (this.lookAway as any).validate();
    }
    if(this.peopleCount && typeof (this.peopleCount as any).validate === 'function') {
      (this.peopleCount as any).validate();
    }
    if(this.stillFrameMotion && typeof (this.stillFrameMotion as any).validate === 'function') {
      (this.stillFrameMotion as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfigVoiceprintConfig extends $dara.Model {
  /**
   * @remarks
   * The voiceprint registration mode. Default value: Explicit.
   * 
   *   | Value | Description |
   *   |-------|-------------|
   *   | Explicit | Explicit registration mode. Users must upload audio through the voiceprint registration API in advance to complete the registration. |
   *   | Implicit | Implicit registration mode. User voice is automatically collected and voiceprint features are generated during the conversation. |
   * 
   * @example
   * Explicit
   */
  registrationMode?: string;
  /**
   * @remarks
   * Specifies whether to enable voiceprint recognition. Default value: false. When voiceprint recognition is enabled, a valid voiceprint ID must be provided.
   * 
   * @example
   * false
   */
  useVoiceprint?: boolean;
  /**
   * @remarks
   * The unique identity ID for voiceprint recognition. Default value: empty. The provided voiceprint ID must be registered through the voiceprint registration API. For API documentation, refer to [Register voiceprint](https://help.aliyun.com/document_detail/2964738.html).
   * 
   * @example
   * zhixiaoxia
   */
  voiceprintId?: string;
  static names(): { [key: string]: string } {
    return {
      registrationMode: 'RegistrationMode',
      useVoiceprint: 'UseVoiceprint',
      voiceprintId: 'VoiceprintId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      registrationMode: 'string',
      useVoiceprint: 'boolean',
      voiceprintId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AIAgentConfig extends $dara.Model {
  /**
   * @remarks
   * The ambient sound configuration for calls.
   */
  ambientSoundConfig?: AIAgentConfigAmbientSoundConfig;
  /**
   * @remarks
   * The automatic speech recognition (ASR) configuration.
   */
  asrConfig?: AIAgentConfigAsrConfig;
  /**
   * @remarks
   * The automatic speech configuration module for the agent, including LLM wait prompts and user idle inquiries.
   */
  autoSpeechConfig?: AIAgentConfigAutoSpeechConfig;
  /**
   * @remarks
   * The digital human configuration. This configuration takes effect only when the workflow includes a digital human node.
   */
  avatarConfig?: AIAgentConfigAvatarConfig;
  /**
   * @remarks
   * The avatar URL of the agent for voice calls. Default value: none.
   * 
   * @example
   * http://example.com/a.jpg
   */
  avatarUrl?: string;
  /**
   * @remarks
   * The type of the agent avatar URL. Default value: none.
   * 
   * @example
   * USER
   */
  avatarUrlType?: string;
  /**
   * @remarks
   * >Notice: **[Deprecated]** Use BackChannelingConfigs instead.</notice>
   * 
   * @deprecated
   */
  backChannelingConfig?: AIAgentConfigBackChannelingConfig[];
  /**
   * @remarks
   * The backchanneling configuration module. When enabled, the system randomly broadcasts short backchanneling phrases at specific trigger points.
   */
  backChannelingConfigs?: AIAgentConfigBackChannelingConfigs[];
  /**
   * @remarks
   * Specifies whether to enable intelligent segmentation. When enabled, fragmented sentences spoken by the user are intelligently merged into a single sentence. Default value: true.
   * 
   * @example
   * true
   */
  enableIntelligentSegment?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the push-to-talk mode. Default value: false.
   * 
   * @example
   * false
   */
  enablePushToTalk?: boolean;
  /**
   * @remarks
   * The experimental feature parameters. Contact technical support if you have any requirements.
   * 
   * @example
   * ""
   */
  experimentalConfig?: string;
  /**
   * @remarks
   * Specifies whether to enable graceful shutdown. Default value: false.
   * 
   * Graceful shutdown: When the agent is stopped, it finishes speaking the current sentence before shutting down, with a maximum speaking time of 10 seconds.
   * 
   * @example
   * false
   */
  gracefulShutdown?: boolean;
  /**
   * @remarks
   * The greeting message. Changes take effect in the next session. Default value: none.
   * 
   * @example
   * hello
   */
  greeting?: string;
  /**
   * @remarks
   * The voice interruption policy configuration.
   */
  interruptConfig?: AIAgentConfigInterruptConfig;
  /**
   * @remarks
   * The large language model (LLM) configuration.
   */
  llmConfig?: AIAgentConfigLlmConfig;
  /**
   * @remarks
   * The maximum idle time without interaction with the agent. The agent goes offline when this time expires. Unit: seconds. Default value: 600.
   * 
   * @example
   * 600
   */
  maxIdleTime?: number;
  /**
   * @remarks
   * The RTC call transfer configuration. When you call the ForwardAIAgentCall operation to transfer an RTC call (CallMode=0) to a regular phone call, this configuration specifies the line and the caller number. The transfer is allowed only if CallerNumber is configured. If CallerNumber is not configured, calling the transfer operation returns a 400 error. This configuration is read only once when the instance starts. Modifications during a call do not take effect. This configuration does not apply to inbound or outbound call transfers. For inbound and outbound call transfers, use InboundCallConfig and OutboundCallConfig respectively.
   */
  transferCallConfig?: AIAgentConfigTransferCallConfig;
  /**
   * @remarks
   * The speech synthesis configuration.
   */
  ttsConfig?: AIAgentConfigTtsConfig;
  /**
   * @remarks
   * The conversation turn detection configuration.
   */
  turnDetectionConfig?: AIAgentConfigTurnDetectionConfig;
  /**
   * @remarks
   * The timeout period for the agent to close the task after the user leaves the session. Unit: seconds. Default value: 5.
   * 
   * @example
   * 5
   */
  userOfflineTimeout?: number;
  /**
   * @remarks
   * The timeout period for the agent to close the task if the user does not join the session. Unit: seconds. Default value: 60.
   * 
   * @example
   * 60
   */
  userOnlineTimeout?: number;
  /**
   * @remarks
   * The video content recognition configuration, which supports sending callbacks to the client with the content recognized by the algorithm in the video.
   */
  vcrConfig?: AIAgentConfigVcrConfig;
  /**
   * @remarks
   * The voiceprint configuration.
   */
  voiceprintConfig?: AIAgentConfigVoiceprintConfig;
  /**
   * @remarks
   * The volume of the agent\"s voice.
   * 
   * - If left empty: The adaptive volume mode recommended by Alibaba Cloud is used by default.
   * 
   * - If specified: The valid range is 0 to 400. Output volume = Voice output volume in the workflow × volume/100. Examples:
   * 1. If volume=0, the output volume is 0.
   * 
   * 2. If volume=100, the output volume is the original volume.
   * 
   * 3. If volume=200, the output volume is twice the original volume.
   * 
   * @example
   * 100
   */
  volume?: number;
  /**
   * @remarks
   * The user instruction before the call starts. The agent responds to this instruction immediately after the call starts.
   * 
   * @example
   * How’s the weather today?
   */
  wakeUpQuery?: string;
  /**
   * @remarks
   * The workflow override parameters. Default value: none.
   * 
   * @example
   * {}
   */
  workflowOverrideParams?: string;
  static names(): { [key: string]: string } {
    return {
      ambientSoundConfig: 'AmbientSoundConfig',
      asrConfig: 'AsrConfig',
      autoSpeechConfig: 'AutoSpeechConfig',
      avatarConfig: 'AvatarConfig',
      avatarUrl: 'AvatarUrl',
      avatarUrlType: 'AvatarUrlType',
      backChannelingConfig: 'BackChannelingConfig',
      backChannelingConfigs: 'BackChannelingConfigs',
      enableIntelligentSegment: 'EnableIntelligentSegment',
      enablePushToTalk: 'EnablePushToTalk',
      experimentalConfig: 'ExperimentalConfig',
      gracefulShutdown: 'GracefulShutdown',
      greeting: 'Greeting',
      interruptConfig: 'InterruptConfig',
      llmConfig: 'LlmConfig',
      maxIdleTime: 'MaxIdleTime',
      transferCallConfig: 'TransferCallConfig',
      ttsConfig: 'TtsConfig',
      turnDetectionConfig: 'TurnDetectionConfig',
      userOfflineTimeout: 'UserOfflineTimeout',
      userOnlineTimeout: 'UserOnlineTimeout',
      vcrConfig: 'VcrConfig',
      voiceprintConfig: 'VoiceprintConfig',
      volume: 'Volume',
      wakeUpQuery: 'WakeUpQuery',
      workflowOverrideParams: 'WorkflowOverrideParams',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ambientSoundConfig: AIAgentConfigAmbientSoundConfig,
      asrConfig: AIAgentConfigAsrConfig,
      autoSpeechConfig: AIAgentConfigAutoSpeechConfig,
      avatarConfig: AIAgentConfigAvatarConfig,
      avatarUrl: 'string',
      avatarUrlType: 'string',
      backChannelingConfig: { 'type': 'array', 'itemType': AIAgentConfigBackChannelingConfig },
      backChannelingConfigs: { 'type': 'array', 'itemType': AIAgentConfigBackChannelingConfigs },
      enableIntelligentSegment: 'boolean',
      enablePushToTalk: 'boolean',
      experimentalConfig: 'string',
      gracefulShutdown: 'boolean',
      greeting: 'string',
      interruptConfig: AIAgentConfigInterruptConfig,
      llmConfig: AIAgentConfigLlmConfig,
      maxIdleTime: 'number',
      transferCallConfig: AIAgentConfigTransferCallConfig,
      ttsConfig: AIAgentConfigTtsConfig,
      turnDetectionConfig: AIAgentConfigTurnDetectionConfig,
      userOfflineTimeout: 'number',
      userOnlineTimeout: 'number',
      vcrConfig: AIAgentConfigVcrConfig,
      voiceprintConfig: AIAgentConfigVoiceprintConfig,
      volume: 'number',
      wakeUpQuery: 'string',
      workflowOverrideParams: 'string',
    };
  }

  validate() {
    if(this.ambientSoundConfig && typeof (this.ambientSoundConfig as any).validate === 'function') {
      (this.ambientSoundConfig as any).validate();
    }
    if(this.asrConfig && typeof (this.asrConfig as any).validate === 'function') {
      (this.asrConfig as any).validate();
    }
    if(this.autoSpeechConfig && typeof (this.autoSpeechConfig as any).validate === 'function') {
      (this.autoSpeechConfig as any).validate();
    }
    if(this.avatarConfig && typeof (this.avatarConfig as any).validate === 'function') {
      (this.avatarConfig as any).validate();
    }
    if(Array.isArray(this.backChannelingConfig)) {
      $dara.Model.validateArray(this.backChannelingConfig);
    }
    if(Array.isArray(this.backChannelingConfigs)) {
      $dara.Model.validateArray(this.backChannelingConfigs);
    }
    if(this.interruptConfig && typeof (this.interruptConfig as any).validate === 'function') {
      (this.interruptConfig as any).validate();
    }
    if(this.llmConfig && typeof (this.llmConfig as any).validate === 'function') {
      (this.llmConfig as any).validate();
    }
    if(this.transferCallConfig && typeof (this.transferCallConfig as any).validate === 'function') {
      (this.transferCallConfig as any).validate();
    }
    if(this.ttsConfig && typeof (this.ttsConfig as any).validate === 'function') {
      (this.ttsConfig as any).validate();
    }
    if(this.turnDetectionConfig && typeof (this.turnDetectionConfig as any).validate === 'function') {
      (this.turnDetectionConfig as any).validate();
    }
    if(this.vcrConfig && typeof (this.vcrConfig as any).validate === 'function') {
      (this.vcrConfig as any).validate();
    }
    if(this.voiceprintConfig && typeof (this.voiceprintConfig as any).validate === 'function') {
      (this.voiceprintConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

