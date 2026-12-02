// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class DescribeAttacksResponseBodyAttacksInputParamItemList extends $dara.Model {
  /**
   * @remarks
   * The processed key.
   * 
   * @example
   * 4E7772EA-1AD0-5583-BA55-A4****
   */
  processedKey?: string;
  /**
   * @remarks
   * The original key.
   * 
   * @example
   * 4E7772EA-1AD0-5583-BA55-A4****
   */
  rawKey?: string;
  /**
   * @remarks
   * The value.
   * 
   * @example
   * 10.101.9.189
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      processedKey: 'ProcessedKey',
      rawKey: 'RawKey',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      processedKey: 'string',
      rawKey: 'string',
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

export class DescribeAttacksResponseBodyAttacks extends $dara.Model {
  /**
   * @remarks
   * The application directory.
   * 
   * @example
   * /app
   */
  appDir?: string;
  /**
   * @remarks
   * The application ID.
   * 
   * @example
   * 661dece60bb1
   */
  appId?: string;
  /**
   * @remarks
   * The application name.
   * 
   * @example
   * zhxy
   */
  appName?: string;
  /**
   * @remarks
   * The virtual device.
   * 
   * @example
   * null
   */
  avd?: string;
  /**
   * @remarks
   * The process command line.
   * 
   * @example
   * jar
   */
  cmdline?: string;
  /**
   * @remarks
   * The confidence level.
   * 
   * @example
   * high
   */
  confidence?: string;
  /**
   * @remarks
   * The detected content.
   * 
   * @example
   * {\"Exist\": \"false\"}
   */
  content?: string;
  /**
   * @remarks
   * The content length.
   * 
   * @example
   * 1024
   */
  contentLength?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  count?: number;
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * {\"All\": 12, \"Online\": 9}
   */
  data?: string;
  /**
   * @remarks
   * The alert handling status.
   * 
   * @example
   * 0
   */
  handleStatus?: number;
  /**
   * @remarks
   * The alert handling time.
   * 
   * @example
   * 1758607200
   */
  handleTimestamp?: number;
  /**
   * @remarks
   * The header name.
   * 
   * @example
   * {\"X-Total-Count\": 1}
   */
  headers?: string;
  /**
   * @remarks
   * The host ID.
   * 
   * @example
   * 100.116.60.78
   */
  hostId?: string;
  /**
   * @remarks
   * The hostname.
   * 
   * @example
   * hostnames
   */
  hostname?: string;
  /**
   * @remarks
   * The list of input parameter items.
   */
  inputParamItemList?: DescribeAttacksResponseBodyAttacksInputParamItemList[];
  /**
   * @remarks
   * The installation method. Valid values:
   * 
   * - 1: Static installation.
   * - 2: Dynamic installation.
   * - 3: ACK installation.
   * 
   * @example
   * 1
   */
  installType?: number;
  /**
   * @remarks
   * The IP address information.
   * 
   * @example
   * 47.92.92.85
   */
  ip?: string;
  /**
   * @remarks
   * The JDK version.
   * 
   * @example
   * 1.8.0_342
   */
  jdk?: string;
  /**
   * @remarks
   * The language.
   * 
   * @example
   * cn
   */
  language?: string;
  /**
   * @remarks
   * The language version of the application descriptor.
   * 
   * @example
   * 1.0
   */
  languageVersion?: string;
  /**
   * @remarks
   * Indicates whether the attack involves large language model assets.
   */
  llmAsset?: boolean;
  /**
   * @remarks
   * The timestamp of the earliest message currently stored in the topic.
   * 
   * @example
   * 1727281449756
   */
  maxTimestamp?: number;
  /**
   * @remarks
   * The attack information.
   * 
   * @example
   * Reads sensitive files through a dangerous stack
   */
  message?: string;
  /**
   * @remarks
   * The request method.
   * 
   * @example
   * POST
   */
  method?: string;
  /**
   * @remarks
   * The middleware instance ID.
   * 
   * @example
   * null
   */
  middlewareInstanceId?: string;
  /**
   * @remarks
   * The timestamp of the latest message currently stored in the topic.
   * 
   * @example
   * 1727281449756
   */
  minTimestamp?: number;
  /**
   * @remarks
   * The operating system type of the server.
   * 
   * @example
   * linux
   */
  os?: string;
  /**
   * @remarks
   * The system architecture.
   * 
   * @example
   * linux
   */
  osArch?: string;
  /**
   * @remarks
   * The model name.
   * 
   * @example
   * aliyun_V3_5.1
   */
  osVersion?: string;
  /**
   * @remarks
   * The database information.
   * 
   * @example
   * PUBLIC_CLOUD
   */
  param?: string;
  /**
   * @remarks
   * The response body.
   * 
   * @example
   * 245256
   */
  payload?: string;
  /**
   * @remarks
   * The minimum packet length.
   * 
   * @example
   * 100
   */
  payloadLength?: number;
  /**
   * @remarks
   * The process.
   * 
   * @example
   * 29719
   */
  pid?: string;
  /**
   * @remarks
   * The RASP version.
   * 
   * @example
   * php
   */
  raspVersion?: string;
  /**
   * @remarks
   * The geographical information.
   * 
   * @example
   * cn-shanghai
   */
  region?: string;
  /**
   * @remarks
   * The IP address of the attacker.
   * 
   * @example
   * 192.168.1.1
   */
  remote?: string;
  /**
   * @remarks
   * The subject alternative name of the certificate.
   * 
   * @example
   * [{\"TagKey\": \"acs:rm:rgId\", \"TagValue\": \"rg-aek25bwhtt22cjq\"}]
   */
  result?: string;
  /**
   * @remarks
   * The defense status.
   * 
   * @example
   * 2
   */
  ruleResult?: string;
  /**
   * @remarks
   * The severity level of the attack. Valid values:
   * - low: Low.
   * - medium: Medium.
   * - high: High.
   * 
   * @example
   * low
   */
  severity?: string;
  /**
   * @remarks
   * The list of stack traces.
   */
  stacktrace?: string[];
  /**
   * @remarks
   * The latest occurrence time. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1724033134746
   */
  time?: string;
  /**
   * @remarks
   * The timestamp.
   * 
   * @example
   * 1712284140
   */
  timestamp?: number;
  /**
   * @remarks
   * The attack type.
   * 
   * @example
   * exact
   */
  type?: string;
  /**
   * @remarks
   * The union ID.
   * 
   * @example
   * 23yaet4dg6ek3s7aj
   */
  unionId?: string;
  /**
   * @remarks
   * The request URL.
   * 
   * @example
   * https://other-general-huadong1.oss-cn-hangzhou.aliyuncs.com/uploadWidget/TaxiInvoice_01.jpeg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      appDir: 'AppDir',
      appId: 'AppId',
      appName: 'AppName',
      avd: 'Avd',
      cmdline: 'Cmdline',
      confidence: 'Confidence',
      content: 'Content',
      contentLength: 'ContentLength',
      count: 'Count',
      data: 'Data',
      handleStatus: 'HandleStatus',
      handleTimestamp: 'HandleTimestamp',
      headers: 'Headers',
      hostId: 'HostId',
      hostname: 'Hostname',
      inputParamItemList: 'InputParamItemList',
      installType: 'InstallType',
      ip: 'Ip',
      jdk: 'Jdk',
      language: 'Language',
      languageVersion: 'LanguageVersion',
      llmAsset: 'LlmAsset',
      maxTimestamp: 'MaxTimestamp',
      message: 'Message',
      method: 'Method',
      middlewareInstanceId: 'MiddlewareInstanceId',
      minTimestamp: 'MinTimestamp',
      os: 'Os',
      osArch: 'OsArch',
      osVersion: 'OsVersion',
      param: 'Param',
      payload: 'Payload',
      payloadLength: 'PayloadLength',
      pid: 'Pid',
      raspVersion: 'RaspVersion',
      region: 'Region',
      remote: 'Remote',
      result: 'Result',
      ruleResult: 'RuleResult',
      severity: 'Severity',
      stacktrace: 'Stacktrace',
      time: 'Time',
      timestamp: 'Timestamp',
      type: 'Type',
      unionId: 'UnionId',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appDir: 'string',
      appId: 'string',
      appName: 'string',
      avd: 'string',
      cmdline: 'string',
      confidence: 'string',
      content: 'string',
      contentLength: 'number',
      count: 'number',
      data: 'string',
      handleStatus: 'number',
      handleTimestamp: 'number',
      headers: 'string',
      hostId: 'string',
      hostname: 'string',
      inputParamItemList: { 'type': 'array', 'itemType': DescribeAttacksResponseBodyAttacksInputParamItemList },
      installType: 'number',
      ip: 'string',
      jdk: 'string',
      language: 'string',
      languageVersion: 'string',
      llmAsset: 'boolean',
      maxTimestamp: 'number',
      message: 'string',
      method: 'string',
      middlewareInstanceId: 'string',
      minTimestamp: 'number',
      os: 'string',
      osArch: 'string',
      osVersion: 'string',
      param: 'string',
      payload: 'string',
      payloadLength: 'number',
      pid: 'string',
      raspVersion: 'string',
      region: 'string',
      remote: 'string',
      result: 'string',
      ruleResult: 'string',
      severity: 'string',
      stacktrace: { 'type': 'array', 'itemType': 'string' },
      time: 'string',
      timestamp: 'number',
      type: 'string',
      unionId: 'string',
      url: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.inputParamItemList)) {
      $dara.Model.validateArray(this.inputParamItemList);
    }
    if(Array.isArray(this.stacktrace)) {
      $dara.Model.validateArray(this.stacktrace);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAttacksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of attack data.
   */
  attacks?: DescribeAttacksResponseBodyAttacks[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 4E7772EA-1AD0-5583-BA55-A4E7B65F****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 289
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      attacks: 'Attacks',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attacks: { 'type': 'array', 'itemType': DescribeAttacksResponseBodyAttacks },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.attacks)) {
      $dara.Model.validateArray(this.attacks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

