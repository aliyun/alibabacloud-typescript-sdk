// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RLJobModelConfig extends $dara.Model {
  /**
   * @remarks
   * 模型名称，在 Models 列表内唯一
   * 
   * This parameter is required.
   * 
   * @example
   * actor
   */
  name?: string;
  /**
   * @remarks
   * 工作容器内的模型绝对路径；可位于 DataSources 挂载目录内，也可由镜像预置
   * 
   * This parameter is required.
   * 
   * @example
   * /mnt/input/models/qwen
   */
  path?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      path: 'Path',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      path: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

