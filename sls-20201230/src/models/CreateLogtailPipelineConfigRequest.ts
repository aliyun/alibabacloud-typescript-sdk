// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLogtailPipelineConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The list of aggregator plugins.
   * >Notice: This is valid only when extended processing plugins are used, and you can use at most one aggregator plugin.
   * 
   * @example
   * [
   *     {
   *       "type": "aggregator_context"
   *     }
   *   ]
   */
  aggregators?: { [key: string]: any }[];
  /**
   * @remarks
   * The name of the configuration.
   * 
   * > The configuration name must be unique within the project to which it belongs and cannot be modified after creation. The naming rules are as follows:
   * > - The name can contain only lowercase letters, digits, hyphens (-), and underscores (_).
   * > - The name must start and end with a lowercase letter or a digit.
   * > - The name must be 2 to 128 characters in length.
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
   * >Notice: Currently, only one flusher_sls plugin is allowed.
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
   * >Notice: Currently, you can configure only one input plugin.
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
   * > - You cannot add native plugins and extended plugins at the same time.
   * > - When you use native plugins, the following requirements must be met:
   * >   - The first processing plugin must be a regex parsing plugin, delimiter mode parsing plugin, JSON parsing plugin, NGINX mode parsing plugin, Apache mode parsing plugin, or IIS mode parsing plugin.
   * >   - Only one time parsing plugin, one filtering plugin, and multiple desensitization plugins are allowed after the first processing plugin.
   */
  processors?: { [key: string]: any }[];
  /**
   * @remarks
   * The task configuration.
   * 
   * @example
   * {
   * 	"maxLogSize": 524288,
   * 	"flushIntervalMs": 3000
   * }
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

