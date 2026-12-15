// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LogtailConfigOutputDetail extends $dara.Model {
  /**
   * @remarks
   * The endpoint. For more information, see [Endpoints](https://help.aliyun.com/document_detail/29008.html).
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou-intranet.log.aliyuncs.com
   */
  endpoint?: string;
  /**
   * @remarks
   * The Logstore name.
   * 
   * This parameter is required.
   * 
   * @example
   * test-logstore
   */
  logstoreName?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The observable data type of the destination Logstore.
   * 
   * @example
   * logs
   */
  telemetryType?: string;
  static names(): { [key: string]: string } {
    return {
      endpoint: 'endpoint',
      logstoreName: 'logstoreName',
      region: 'region',
      telemetryType: 'telemetryType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpoint: 'string',
      logstoreName: 'string',
      region: 'string',
      telemetryType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class LogtailConfig extends $dara.Model {
  /**
   * @remarks
   * The name of the Logtail configuration. The name must be unique within the project to which the configuration belongs. The name cannot be modified after the Logtail configuration is created. Naming rules:
   * - The name can contain only lowercase letters, digits, hyphens (-), and underscores (_).
   * - The name must start and end with a lowercase letter or digit.
   * - The name must be 2 to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * test-config
   */
  configName?: string;
  /**
   * @remarks
   * The time when the Logtail configuration was created. This value is a UNIX timestamp representing the number of seconds that have elapsed since January 1, 1970, 00:00:00 UTC.
   * 
   * @example
   * 1655176807
   */
  createTime?: number;
  /**
   * @remarks
   * The configuration of the log input. For more information, see [inputDetail parameter description](https://help.aliyun.com/document_detail/29058.html).
   * 
   * This parameter is required.
   * 
   * @example
   * "logType": "common_reg_log", "logPath": "/var/log/httpd/", "filePattern": "access*.log", "localStorage": true, "timeFormat": "%Y/%m/%d %H:%M:%S", "logBeginRegex": ".*", "regex": "(\w+)(\s+)", "key" :["key1", "key2"], "filterKey":["key1"], "filterRegex":["regex1"], "fileEncoding":"utf8", "topicFormat": "none"
   */
  inputDetail?: { [key: string]: any };
  /**
   * @remarks
   * The method of log input. Valid values:
   * - **plugin**: Collects logs such as MySQL Binlog by using Logtail plugins.
   * - **file**: Collects logs from text files by using fixed modes such as regex mode and separator mode.
   * 
   * This parameter is required.
   * 
   * @example
   * file
   */
  inputType?: string;
  /**
   * @remarks
   * The time when the Logtail configuration was last updated. This value is a UNIX timestamp representing the number of seconds that have elapsed since January 1, 1970, 00:00:00 UTC.
   * 
   * @example
   * 1655176807
   */
  lastModifyTime?: number;
  /**
   * @remarks
   * The log sample.
   * 
   * @example
   * 2022-06-14 11:13:29.796 | DEBUG    | __main__:<module>:1 - hello world
   */
  logSample?: string;
  /**
   * @remarks
   * The configuration of the log output. For more information, see [outputDetail parameter description](https://help.aliyun.com/document_detail/29058.html).
   * 
   * This parameter is required.
   */
  outputDetail?: LogtailConfigOutputDetail;
  /**
   * @remarks
   * The method of log output. Only LogService is supported, which means data can only be uploaded to Simple Log Service.
   * 
   * This parameter is required.
   * 
   * @example
   * LogService
   */
  outputType?: string;
  static names(): { [key: string]: string } {
    return {
      configName: 'configName',
      createTime: 'createTime',
      inputDetail: 'inputDetail',
      inputType: 'inputType',
      lastModifyTime: 'lastModifyTime',
      logSample: 'logSample',
      outputDetail: 'outputDetail',
      outputType: 'outputType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configName: 'string',
      createTime: 'number',
      inputDetail: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      inputType: 'string',
      lastModifyTime: 'number',
      logSample: 'string',
      outputDetail: LogtailConfigOutputDetail,
      outputType: 'string',
    };
  }

  validate() {
    if(this.inputDetail) {
      $dara.Model.validateMap(this.inputDetail);
    }
    if(this.outputDetail && typeof (this.outputDetail as any).validate === 'function') {
      (this.outputDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

