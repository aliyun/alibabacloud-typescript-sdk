// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class AskDlfUsageSummaryGroups extends $dara.Model {
  /**
   * @remarks
   * 缓存写入输入 Token，十进制整数字符串。未知时可为空。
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
   * 缓存模式。
   * 
   * @example
   * IMPLICIT
   */
  cacheMode?: string;
  /**
   * @remarks
   * 缓存命中输入 Token，十进制整数字符串。未知时可为空。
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
   * 按日分组时返回 UTC+8 的自然日，格式为 YYYY-MM-DD。
   * 
   * @example
   * 2026-12-02
   */
  date?: string;
  /**
   * @remarks
   * 百炼部署范围。
   * 
   * @example
   * MAINLAND_CHINA
   */
  deploymentScope?: string;
  /**
   * @remarks
   * 图像输入 Token，十进制整数字符串。未知时可为空。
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
   * 单次调用的输入量区间。
   * 
   * @example
   * 0_TO_1M
   */
  inputTier?: string;
  /**
   * @remarks
   * 总输入 Token，十进制整数字符串。未知时可为空。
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
   * 回包模型名，缺省时使用请求模型名。
   * 
   * @example
   * qwen3.8-max
   */
  model?: string;
  /**
   * @remarks
   * 输出 Token，十进制整数字符串。未知时可为空。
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
   * 调用协议。
   * 
   * @example
   * CHAT
   */
  protocol?: string;
  /**
   * @remarks
   * 百炼服务地域。
   * 
   * @example
   * cn-beijing
   */
  providerRegion?: string;
  /**
   * @remarks
   * 普通输入 Token，十进制整数字符串，未知时可为空。
   * 
   * @example
   * 768
   */
  regularInputTokens?: string;
  /**
   * @remarks
   * 此分组的确认调用次数，十进制整数字符串。
   * 
   * @example
   * 1
   */
  requestCount?: string;
  /**
   * @remarks
   * 使用百炼的服务来源。
   * 
   * @example
   * MORAX
   */
  sourceSystem?: string;
  /**
   * @remarks
   * 文本输入 Token，十进制整数字符串。未知时可为空。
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
   * 按场景分组时返回业务场景，未分类返回 UNCLASSIFIED。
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
   * 本次查询时间，Unix 毫秒。
   * 
   * This parameter is required.
   * 
   * @example
   * 1796227200000
   */
  dataAsOf?: number;
  /**
   * @remarks
   * 已确认用量的分组明细。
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

