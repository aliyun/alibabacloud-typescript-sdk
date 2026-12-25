// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ObserveGroupRelatedEntityType extends $dara.Model {
  /**
   * @remarks
   * 实体中文名称。
   * 
   * @example
   * RocketMQ Topic
   */
  cnName?: string;
  /**
   * @remarks
   * 关联方向，当前固定为 outgoing，表示沿主实体的直接出边查找关联实体。
   * 
   * @example
   * outgoing
   */
  direction?: string;
  /**
   * @remarks
   * 实体域。
   * 
   * @example
   * acs
   */
  domain?: string;
  /**
   * @remarks
   * 实体英文名称。
   * 
   * @example
   * RocketMQ Topic
   */
  enName?: string;
  /**
   * @remarks
   * 实体所属 CommonSchema group。
   * 
   * @example
   * acs-rocketmq
   */
  entityGroup?: string;
  /**
   * @remarks
   * 直接出边关系，use / run_on / calls / contains。
   * 
   * @example
   * contains
   */
  relation?: string;
  /**
   * @remarks
   * 关联实体类型。
   * 
   * @example
   * acs.rocketmq.topic
   */
  type?: string;
  /**
   * @remarks
   * 生效 CommonSchema 版本。
   * 
   * @example
   * 0.1.14
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      cnName: 'cnName',
      direction: 'direction',
      domain: 'domain',
      enName: 'enName',
      entityGroup: 'entityGroup',
      relation: 'relation',
      type: 'type',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cnName: 'string',
      direction: 'string',
      domain: 'string',
      enName: 'string',
      entityGroup: 'string',
      relation: 'string',
      type: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

