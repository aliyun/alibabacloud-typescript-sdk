// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateParameterRequestProperties extends $dara.Model {
  /**
   * @remarks
   * The project environment. Valid values:
   * - Prod: Production.
   * - Dev: Development.
   * 
   * @example
   * Prod
   */
  envType?: string;
  /**
   * @remarks
   * The value of the parameter. Only Chinese characters, letters, digits, and specific special characters are allowed, such as /, :, ., [, ], ,, \, \", ", _, =, ?, space, carriage return, line feed, +, -, *, %, &, @, !, $, #, {, and }.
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

export class CreateParameterRequest extends $dara.Model {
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
   * The name of the parameter. The name must be unique within the workspace. It must start with "workspace.". The subsequent content must start with a letter and can contain only letters, underscores, and digits. The total length of the name cannot exceed 255 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * workspace.para
   */
  name?: string;
  /**
   * @remarks
   * The ID of the account of the owner.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456789
   */
  owner?: string;
  /**
   * @remarks
   * The ID of the workspace. This parameter is required when Scope is set to Project.
   * 
   * This parameter is required.
   * 
   * @example
   * 1000
   */
  projectId?: number;
  /**
   * @remarks
   * Sets the values of the parameter in different environments. When you create a parameter, you must specify a production environment configuration by setting EnvType to Prod and providing a non-empty Value. To configure the development environment, add another configuration with EnvType set to Dev. If multiple configurations are specified for the same environment, the last one takes precedence.
   * 
   * This parameter is required.
   */
  properties?: CreateParameterRequestProperties[];
  /**
   * @remarks
   * The scope of the parameter. Default value: Project. Other types are not supported.
   * 
   * @example
   * Project
   */
  scope?: string;
  /**
   * @remarks
   * The type. Valid values:
   * - PlainConstant: Constant (plaintext).
   * - SecretConstant: Constant (ciphertext).
   * - Variable: Variable.
   * 
   * This parameter is required.
   * 
   * @example
   * PlainConstant
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      owner: 'Owner',
      projectId: 'ProjectId',
      properties: 'Properties',
      scope: 'Scope',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      owner: 'string',
      projectId: 'number',
      properties: { 'type': 'array', 'itemType': CreateParameterRequestProperties },
      scope: 'string',
      type: 'string',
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

