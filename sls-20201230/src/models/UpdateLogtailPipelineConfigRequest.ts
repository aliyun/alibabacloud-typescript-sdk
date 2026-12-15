// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateLogtailPipelineConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The list of aggregator plugins.
   * 
   * >Notice: Valid only when extended processing plugins are used. A maximum of one aggregator plugin is allowed.
   * 
   * @example
   * [
   *     {
   *       "type": "aggregator_context"
   *     }
   * ]
   */
  aggregators?: { [key: string]: any }[];
  /**
   * @remarks
   * The name of the configuration.
   * 
   * >Notice: Must be consistent with the outer configName parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * test-config
   */
  configName?: string;
  /**
   * @remarks
   * The list of output plugins.
   * 
   * >Notice: Currently, only one Simple Log Service output plugin is allowed.
   * 
   * This parameter is required.
   */
  flushers?: { [key: string]: any }[];
  /**
   * @remarks
   * The global configuration.
   * 
   * @example
   * {
   *     "topicType": "filepath",
   *     "topicFormat": "/var/log/(.*).log",
   *     "enableTimestampNanosecond": false
   *   }
   */
  global?: { [key: string]: any };
  /**
   * @remarks
   * The list of input plugins.
   * 
   * >Notice: Currently, only one input plugin can be configured.
   * 
   * This parameter is required.
   */
  inputs?: { [key: string]: any }[];
  /**
   * @remarks
   * The log sample. Multiple logs are supported.
   * 
   * @example
   * 2022-06-14 11:13:29.796 | DEBUG    | __main__:<module>:1 - hello world
   */
  logSample?: string;
  /**
   * @remarks
   * The list of processing plugins.
   * 
   * > Processing plugins are divided into native processing plugins and extended processing plugins. For more information, refer to [Processing plugins](https://help.aliyun.com/document_detail/64957.html).
   * 
   * >Notice: 
   * 
   * > - Native plugins can only be used to collect text logs.
   * > - Adding native plugins and extended plugins at the same time is not supported.
   * > - When using native plugins, the following requirements must be met:
   * >   - The first processing plugin must be a regex parsing plugin, delimiter mode parsing plugin, JSON parsing plugin, NGINX mode parsing plugin, Apache mode parsing plugin, or IIS mode parsing plugin.
   * >   - Only one time parsing plugin, one filtering plugin, and multiple desensitization plugins are allowed after the first processing plugin.
   */
  processors?: { [key: string]: any }[];
  /**
   * @remarks
   * The task configuration.
   * 
   * @example
   * {"taskId":"xxxxxxxxx"}
   */
  task?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      aggregators: 'aggregators',
      configName: 'configName',
      flushers: 'flushers',
      global: 'global',
      inputs: 'inputs',
      logSample: 'logSample',
      processors: 'processors',
      task: 'task',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggregators: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      configName: 'string',
      flushers: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      global: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      inputs: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      logSample: 'string',
      processors: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      task: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(Array.isArray(this.aggregators)) {
      $dara.Model.validateArray(this.aggregators);
    }
    if(Array.isArray(this.flushers)) {
      $dara.Model.validateArray(this.flushers);
    }
    if(this.global) {
      $dara.Model.validateMap(this.global);
    }
    if(Array.isArray(this.inputs)) {
      $dara.Model.validateArray(this.inputs);
    }
    if(Array.isArray(this.processors)) {
      $dara.Model.validateArray(this.processors);
    }
    if(this.task) {
      $dara.Model.validateMap(this.task);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

