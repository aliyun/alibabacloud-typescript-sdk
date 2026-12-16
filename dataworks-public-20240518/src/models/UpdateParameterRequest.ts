// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateParameterRequestProperties extends $dara.Model {
  /**
   * @remarks
   * The project environment.
   * - Prod: Production.
   * - Dev: Development.
   * 
   * @example
   * Prod
   */
  envType?: string;
  /**
   * @remarks
   * The parameter value.
   * 
   * @example
   * value123
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      envType: 'EnvType',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      envType: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateParameterRequest extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * This is a test parameter
   */
  description?: string;
  /**
   * @remarks
   * The ID of the parameter to be updated. You can obtain the ID from the `PagingInfo.Parameters[].Id` field in the response of the [ListParameters](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListParameters) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345
   */
  id?: number;
  /**
   * @remarks
   * The account ID of the owner.
   * 
   * @example
   * 123456789
   */
  owner?: string;
  /**
   * @remarks
   * The property configurations of the parameter values to be updated. You can omit this parameter if you only update the owner or description. If you specify `Prod`, the value cannot be empty. If the same environment is specified multiple times, the last item is used.
   */
  properties?: UpdateParameterRequestProperties[];
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      id: 'Id',
      owner: 'Owner',
      properties: 'Properties',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      id: 'number',
      owner: 'string',
      properties: { 'type': 'array', 'itemType': UpdateParameterRequestProperties },
    };
  }

  validate() {
    if(Array.isArray(this.properties)) {
      $dara.Model.validateArray(this.properties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

