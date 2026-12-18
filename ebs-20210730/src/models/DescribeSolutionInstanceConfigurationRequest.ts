// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSolutionInstanceConfigurationRequestParameters extends $dara.Model {
  /**
   * @remarks
   * The name of the parameter defined in the template.
   * 
   * > Parameters is optional. If Parameters is specified, ParameterKey is required.
   * 
   * This parameter is required.
   * 
   * @example
   * dataDiskType
   */
  parameterKey?: string;
  /**
   * @remarks
   * The value of the parameter defined in the template.
   * 
   * > Parameters is optional. If Parameters is specified, ParameterValue is required.
   * 
   * This parameter is required.
   * 
   * @example
   * cloud_essd
   */
  parameterValue?: string;
  static names(): { [key: string]: string } {
    return {
      parameterKey: 'ParameterKey',
      parameterValue: 'ParameterValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      parameterKey: 'string',
      parameterValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSolutionInstanceConfigurationRequest extends $dara.Model {
  /**
   * @remarks
   * Ensures the idempotence of the request. You can generate the value on the client side and ensure that the value is unique across different requests. The ClientToken parameter only supports ASCII characters and cannot exceed 64 characters in length. For more information, see [How to ensure idempotence](https://help.aliyun.com/document_detail/25693.html).
   * 
   * @example
   * 123e4567-e89b-12d3-a456-42665544****
   */
  clientToken?: string;
  /**
   * @remarks
   * The configuration query parameters.
   */
  parameters?: DescribeSolutionInstanceConfigurationRequestParameters[];
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The Solutions ID.
   * 
   * This parameter is required.
   * 
   * @example
   * sln-xxxxx
   */
  solutionId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      parameters: 'Parameters',
      regionId: 'RegionId',
      solutionId: 'SolutionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      parameters: { 'type': 'array', 'itemType': DescribeSolutionInstanceConfigurationRequestParameters },
      regionId: 'string',
      solutionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.parameters)) {
      $dara.Model.validateArray(this.parameters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

