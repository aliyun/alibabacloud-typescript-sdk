// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AutoPassPolicy extends $dara.Model {
  /**
   * @remarks
   * 选中的命令前缀，数组必须且只能包含一个前缀；与 fullCommand 二选一。
   * 
   * @example
   * ["starops sls"]
   */
  commandPrefix?: string[];
  /**
   * @remarks
   * 精确匹配的完整命令，必须为非空命令；与 commandPrefix 二选一。
   * 
   * @example
   * starops tool list
   */
  fullCommand?: string;
  /**
   * @remarks
   * 有效规则必须提供版本，当前为 v1.0.0。
   * 
   * @example
   * v1.0.0
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      commandPrefix: 'commandPrefix',
      fullCommand: 'fullCommand',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commandPrefix: { 'type': 'array', 'itemType': 'string' },
      fullCommand: 'string',
      version: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.commandPrefix)) {
      $dara.Model.validateArray(this.commandPrefix);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

