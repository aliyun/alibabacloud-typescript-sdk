// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { NodeSelector } from "./NodeSelector";


export class Script extends $dara.Model {
  /**
   * @remarks
   * The execution failure policy. Valid values:
   * - FAILED_CONTINUE: Does not block cluster creation or cluster scaling upon failure.
   * - FAILED_BLOCK: Blocks cluster creation or cluster scaling upon failure.
   * 
   * @example
   * FAILED_CONTINUE
   */
  executionFailStrategy?: string;
  /**
   * @remarks
   * The execution timing of the script. Valid values:
   * - BEFORE_INSTALL: Before the application is installed.
   * - BEFORE_START: Before the application is started.
   * - AFTER_STARTED: After the application is started.
   * 
   * @example
   * BEFORE_INSTALL
   */
  executionMoment?: string;
  /**
   * @remarks
   * The node selector.
   * 
   * This parameter is required.
   */
  nodeSelector?: NodeSelector;
  /**
   * @remarks
   * > **[Deprecated]** Scripts are executed in the order in which they are defined.
   * 
   * @example
   * 1
   * 
   * @deprecated
   */
  priority?: number;
  /**
   * @remarks
   * The execution parameters of the script. Optional.
   * 
   * @example
   * -host 10.0.10.5 -m 30
   */
  scriptArgs?: string;
  /**
   * @remarks
   * The name of the script. Required. The name must be 1 to 64 characters in length and must start with a letter or a Chinese character. It cannot start with http:// or https://. It can contain Chinese characters, English letters, digits, underscores (_), and hyphens (-).
   * 
   * This parameter is required.
   * 
   * @example
   * ScriptName-1
   */
  scriptName?: string;
  /**
   * @remarks
   * The OSS path of the script. Required. Must start with oss://.
   * 
   * This parameter is required.
   * 
   * @example
   * oss://bucket1/update_hosts.sh
   */
  scriptPath?: string;
  static names(): { [key: string]: string } {
    return {
      executionFailStrategy: 'ExecutionFailStrategy',
      executionMoment: 'ExecutionMoment',
      nodeSelector: 'NodeSelector',
      priority: 'Priority',
      scriptArgs: 'ScriptArgs',
      scriptName: 'ScriptName',
      scriptPath: 'ScriptPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      executionFailStrategy: 'string',
      executionMoment: 'string',
      nodeSelector: NodeSelector,
      priority: 'number',
      scriptArgs: 'string',
      scriptName: 'string',
      scriptPath: 'string',
    };
  }

  validate() {
    if(this.nodeSelector && typeof (this.nodeSelector as any).validate === 'function') {
      (this.nodeSelector as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

