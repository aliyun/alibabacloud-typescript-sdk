// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetUserPropertiesRequestProperties extends $dara.Model {
  /**
   * @remarks
   * The name of the custom user property.
   * 
   * @example
   * department
   */
  propertyKey?: string;
  /**
   * @remarks
   * The value of the custom user property.
   * 
   * @example
   * A
   */
  propertyValue?: string;
  static names(): { [key: string]: string } {
    return {
      propertyKey: 'PropertyKey',
      propertyValue: 'PropertyValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      propertyKey: 'string',
      propertyValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SetUserPropertiesRequest extends $dara.Model {
  /**
   * @remarks
   * The channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The list of custom user properties to set.
   */
  properties?: SetUserPropertiesRequestProperties[];
  /**
   * @remarks
   * The user ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 111****
   */
  userId?: number;
  /**
   * @remarks
   * The username.
   * 
   * This parameter is required.
   * 
   * @example
   * alice
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      properties: 'Properties',
      userId: 'UserId',
      userName: 'UserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      properties: { 'type': 'array', 'itemType': SetUserPropertiesRequestProperties },
      userId: 'number',
      userName: 'string',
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

