// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSwimLaneRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the swim lane group.
   * 
   * @example
   * test
   */
  groupName?: string;
  /**
   * @remarks
   * The value is fixed to `ASM_TRAFFIC_TAG`.
   * 
   * @example
   * ASM_TRAFFIC_TAG
   */
  labelSelectorKey?: string;
  /**
   * @remarks
   * The value of the `ASM_TRAFFIC_TAG` label.
   * 
   * @example
   * v1
   */
  labelSelectorValue?: string;
  /**
   * @remarks
   * The Service Mesh instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * c1234567890abcdef1234567890abcdef
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * A list of services to associate with the swim lane.
   * 
   * @example
   * ["sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mocka","sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mockb","sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mockc"]
   */
  servicesList?: string;
  /**
   * @remarks
   * The name of the swim lane.
   * 
   * @example
   * s1
   */
  swimLaneName?: string;
  static names(): { [key: string]: string } {
    return {
      groupName: 'GroupName',
      labelSelectorKey: 'LabelSelectorKey',
      labelSelectorValue: 'LabelSelectorValue',
      serviceMeshId: 'ServiceMeshId',
      servicesList: 'ServicesList',
      swimLaneName: 'SwimLaneName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupName: 'string',
      labelSelectorKey: 'string',
      labelSelectorValue: 'string',
      serviceMeshId: 'string',
      servicesList: 'string',
      swimLaneName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

