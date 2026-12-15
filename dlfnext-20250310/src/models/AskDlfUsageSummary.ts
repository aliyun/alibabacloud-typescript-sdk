// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class AskDlfUsageSummaryGroups extends $dara.Model {
  /**
   * @remarks
   * The number of cache creation input tokens, as a decimal integer string. This field can be empty if unknown.
   * 
   * @example
   * 0
   * 
   * **if can be null:**
   * true
   */
  cacheCreationTokens?: string;
  /**
   * @remarks
   * The cache mode.
   * 
   * @example
   * IMPLICIT
   */
  cacheMode?: string;
  /**
   * @remarks
   * The number of cache hit input tokens, as a decimal integer string. This field can be empty if unknown.
   * 
   * @example
   * 256
   * 
   * **if can be null:**
   * true
   */
  cachedTokens?: string;
  /**
   * @remarks
   * The calendar day in UTC+8 when grouped by day, in the YYYY-MM-DD format.
   * 
   * @example
   * 2026-12-02
   */
  date?: string;
  /**
   * @remarks
   * The deployment scope of Model Studio.
   * 
   * @example
   * MAINLAND_CHINA
   */
  deploymentScope?: string;
  /**
   * @remarks
   * The number of image input tokens, as a decimal integer string. This field can be empty if unknown.
   * 
   * @example
   * 0
   * 
   * **if can be null:**
   * true
   */
  imageTokens?: string;
  /**
   * @remarks
   * The input volume range for a single call.
   * 
   * @example
   * 0_TO_1M
   */
  inputTier?: string;
  /**
   * @remarks
   * The total number of input tokens, as a decimal integer string. This field can be empty if unknown.
   * 
   * @example
   * 1024
   * 
   * **if can be null:**
   * true
   */
  inputTokens?: string;
  /**
   * @remarks
   * The model name in the response. If omitted, the requested model name is used.
   * 
   * @example
   * qwen3.8-max
   */
  model?: string;
  /**
   * @remarks
   * The number of output tokens, as a decimal integer string. This field can be empty if unknown.
   * 
   * @example
   * 128
   * 
   * **if can be null:**
   * true
   */
  outputTokens?: string;
  /**
   * @remarks
   * The protocol used for the call.
   * 
   * @example
   * CHAT
   */
  protocol?: string;
  /**
   * @remarks
   * The region of the Model Studio service.
   * 
   * @example
   * cn-beijing
   */
  providerRegion?: string;
  /**
   * @remarks
   * The number of regular input tokens, as a decimal integer string. This field can be empty if unknown.
   * 
   * @example
   * 768
   */
  regularInputTokens?: string;
  /**
   * @remarks
   * The number of confirmed calls for this group, as a decimal integer string.
   * 
   * @example
   * 1
   */
  requestCount?: string;
  /**
   * @remarks
   * The service source that uses Model Studio.
   * 
   * @example
   * MORAX
   */
  sourceSystem?: string;
  /**
   * @remarks
   * The number of text input tokens, as a decimal integer string. This field can be empty if unknown.
   * 
   * @example
   * 1024
   * 
   * **if can be null:**
   * true
   */
  textTokens?: string;
  /**
   * @remarks
   * The usage scenario returned when grouped by scenario, or UNCLASSIFIED if unclassified.
   * 
   * @example
   * CHAT
   * 
   * **if can be null:**
   * true
   */
  usageScene?: string;
  static names(): { [key: string]: string } {
    return {
      cacheCreationTokens: 'cacheCreationTokens',
      cacheMode: 'cacheMode',
      cachedTokens: 'cachedTokens',
      date: 'date',
      deploymentScope: 'deploymentScope',
      imageTokens: 'imageTokens',
      inputTier: 'inputTier',
      inputTokens: 'inputTokens',
      model: 'model',
      outputTokens: 'outputTokens',
      protocol: 'protocol',
      providerRegion: 'providerRegion',
      regularInputTokens: 'regularInputTokens',
      requestCount: 'requestCount',
      sourceSystem: 'sourceSystem',
      textTokens: 'textTokens',
      usageScene: 'usageScene',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cacheCreationTokens: 'string',
      cacheMode: 'string',
      cachedTokens: 'string',
      date: 'string',
      deploymentScope: 'string',
      imageTokens: 'string',
      inputTier: 'string',
      inputTokens: 'string',
      model: 'string',
      outputTokens: 'string',
      protocol: 'string',
      providerRegion: 'string',
      regularInputTokens: 'string',
      requestCount: 'string',
      sourceSystem: 'string',
      textTokens: 'string',
      usageScene: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AskDlfUsageSummary extends $dara.Model {
  /**
   * @remarks
   * The time of this query, in UNIX milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1796227200000
   */
  dataAsOf?: number;
  /**
   * @remarks
   * The grouping details of the confirmed usage.
   * 
   * This parameter is required.
   */
  groups?: AskDlfUsageSummaryGroups[];
  static names(): { [key: string]: string } {
    return {
      dataAsOf: 'dataAsOf',
      groups: 'groups',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataAsOf: 'number',
      groups: { 'type': 'array', 'itemType': AskDlfUsageSummaryGroups },
    };
  }

  validate() {
    if(Array.isArray(this.groups)) {
      $dara.Model.validateArray(this.groups);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

