// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTimeTriggerScalingRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the compute group.
   * 
   * @example
   * ng-d332aa8bca48****
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The ID of the cluster instance.
   * 
   * @example
   * c-1234567890abcdef
   */
  instanceId?: string;
  /**
   * @remarks
   * The JSON string of the TIME rule to preview. When previewing the rule, you must also specify the instanceId, NodeGroupId, and the schemaVersion that supports the rule.
   * 
   * @example
   * {"schemaVersion":4,"scalingRuleName":"preview-example","nodeNumber":1,"schedule":{"frequency":"ONCE","timeZone":"Asia/Shanghai","start":{"date":"2026-12-03","time":"17:00"},"duration":{"value":10,"unit":"MINUTE"}}}
   */
  previewRule?: string;
  /**
   * @remarks
   * The protocol version of the scheduled scaling rule.
   * 
   * @example
   * 4
   */
  schemaVersion?: number;
  static names(): { [key: string]: string } {
    return {
      nodeGroupId: 'NodeGroupId',
      instanceId: 'instanceId',
      previewRule: 'previewRule',
      schemaVersion: 'schemaVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeGroupId: 'string',
      instanceId: 'string',
      previewRule: 'string',
      schemaVersion: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

