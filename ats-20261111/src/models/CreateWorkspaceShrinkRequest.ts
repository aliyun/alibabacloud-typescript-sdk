// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWorkspaceShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * 客户端生成的幂等标识。同一次操作重试时复用原值。
   * 
   * This parameter is required.
   * 
   * @example
   * login-regression-001
   */
  clientToken?: string;
  /**
   * @remarks
   * 客户V交换机 ID 列表。
   */
  customerVSwitchIdsShrink?: string;
  /**
   * @remarks
   * 客户VPC ID。
   * 
   * @example
   * vpc-bp1example00000000001
   */
  customerVpcId?: string;
  /**
   * @remarks
   * 客户VPC地域。
   * 
   * @example
   * cn-hangzhou
   */
  customerVpcRegion?: string;
  /**
   * @remarks
   * 对该条目内容或用途的说明。
   * 
   * @example
   * 验证测试环境中的登录功能
   */
  description?: string;
  /**
   * @remarks
   * 名称。
   * 
   * This parameter is required.
   * 
   * @example
   * 登录回归
   */
  name?: string;
  /**
   * @remarks
   * 探测目标列表。
   */
  probeTargetsShrink?: string;
  /**
   * @remarks
   * 安全分组提示 ID 列表。
   */
  securityGroupHintIdsShrink?: string;
  /**
   * @remarks
   * 测试子网模式。
   * 
   * @example
   * SELECTED
   */
  testSubnetMode?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      customerVSwitchIdsShrink: 'CustomerVSwitchIds',
      customerVpcId: 'CustomerVpcId',
      customerVpcRegion: 'CustomerVpcRegion',
      description: 'Description',
      name: 'Name',
      probeTargetsShrink: 'ProbeTargets',
      securityGroupHintIdsShrink: 'SecurityGroupHintIds',
      testSubnetMode: 'TestSubnetMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      customerVSwitchIdsShrink: 'string',
      customerVpcId: 'string',
      customerVpcRegion: 'string',
      description: 'string',
      name: 'string',
      probeTargetsShrink: 'string',
      securityGroupHintIdsShrink: 'string',
      testSubnetMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

