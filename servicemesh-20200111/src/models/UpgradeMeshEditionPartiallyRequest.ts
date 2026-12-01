// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpgradeMeshEditionPartiallyRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to continue upgrading the ASM gateway. Valid values:
   * 
   * - `true`: Upgrades the ASM gateway.
   * 
   * - `false`: Does not upgrade the ASM gateway.
   * 
   * @example
   * true
   */
  ASMGatewayContinue?: boolean;
  /**
   * @remarks
   * The version to which you want to upgrade the instance. If you set this parameter, the backend checks if the target version matches this expected version. The upgrade proceeds only if the versions match. If they do not match, the `UpgradedVersion.NotExpected` fault is returned.
   * 
   * @example
   * v1.15.3.118-g4712daf0-aliyun
   */
  expectedVersion?: string;
  /**
   * @remarks
   * Specifies whether to perform only a precheck. If set to true, the system performs a precheck but does not start the upgrade.
   * 
   * @example
   * false
   */
  preCheck?: boolean;
  /**
   * @remarks
   * The ID of the ASM instance.
   * 
   * This parameter is required.
   * 
   * @example
   * ca04bc38979214bf2882be79d39b4****
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * Specifies whether to switch the instance to the Professional Edition. Valid values:
   * 
   * - `true`: Switches the instance to the Professional Edition.
   * 
   * - `false`: Does not switch the instance to the Professional Edition.
   * 
   * @example
   * true
   * 
   * @deprecated
   */
  switchToPro?: boolean;
  /**
   * @remarks
   * The list of ASM gateways to upgrade. Separate multiple gateway names with commas.
   * 
   * @example
   * istio-system:ingressgateway1,istio-system:ingressgateway2
   */
  upgradeGatewayRecords?: string;
  static names(): { [key: string]: string } {
    return {
      ASMGatewayContinue: 'ASMGatewayContinue',
      expectedVersion: 'ExpectedVersion',
      preCheck: 'PreCheck',
      serviceMeshId: 'ServiceMeshId',
      switchToPro: 'SwitchToPro',
      upgradeGatewayRecords: 'UpgradeGatewayRecords',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ASMGatewayContinue: 'boolean',
      expectedVersion: 'string',
      preCheck: 'boolean',
      serviceMeshId: 'string',
      switchToPro: 'boolean',
      upgradeGatewayRecords: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

