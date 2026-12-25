// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateApplicationResponseBodyComponents extends $dara.Model {
  /**
   * @remarks
   * The subcomponent ID.
   * 
   * @example
   * pac-********************
   */
  componentId?: string;
  static names(): { [key: string]: string } {
    return {
      componentId: 'ComponentId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      componentId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateApplicationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The application ID.
   * 
   * @example
   * pa-********************
   */
  applicationId?: string;
  /**
   * @remarks
   * The list of subcomponents.
   */
  components?: CreateApplicationResponseBodyComponents[];
  /**
   * @remarks
   * The application description.
   * 
   * @example
   * myapp
   */
  description?: string;
  /**
   * @remarks
   * The name of the model space. This parameter is returned when the model space is formally created and used.
   * 
   * @example
   * pms-app01a2b3c4d5e6f7
   */
  modelSpaceName?: string;
  /**
   * @remarks
   * The generated order ID.
   * 
   * @example
   * 2148126708*****
   */
  orderId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 3E5CD764-FCCA-5C9C-838E-20E0DE84B2AF
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the resources are sufficient. This parameter is returned only when DryRun is set to true.
   * 
   * @example
   * true
   */
  resourceAvailable?: boolean;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-********************
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * Indicates whether the model space is used. This parameter is returned during a dry run.
   * 
   * @example
   * true
   */
  useModelSpace?: boolean;
  static names(): { [key: string]: string } {
    return {
      applicationId: 'ApplicationId',
      components: 'Components',
      description: 'Description',
      modelSpaceName: 'ModelSpaceName',
      orderId: 'OrderId',
      requestId: 'RequestId',
      resourceAvailable: 'ResourceAvailable',
      resourceGroupId: 'ResourceGroupId',
      useModelSpace: 'UseModelSpace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationId: 'string',
      components: { 'type': 'array', 'itemType': CreateApplicationResponseBodyComponents },
      description: 'string',
      modelSpaceName: 'string',
      orderId: 'string',
      requestId: 'string',
      resourceAvailable: 'boolean',
      resourceGroupId: 'string',
      useModelSpace: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.components)) {
      $dara.Model.validateArray(this.components);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

