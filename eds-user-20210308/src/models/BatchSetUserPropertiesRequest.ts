// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchSetUserPropertiesRequestProperties extends $dara.Model {
  /**
   * @remarks
   * The name of the custom user property.
   * 
   * This parameter is required.
   * 
   * @example
   * department
   */
  propertyKey?: string;
  /**
   * @remarks
   * The value of the custom user property.
   * 
   * This parameter is required.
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

export class BatchSetUserPropertiesRequestUsers extends $dara.Model {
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
      userId: 'UserId',
      userName: 'UserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      userId: 'number',
      userName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchSetUserPropertiesRequest extends $dara.Model {
  /**
   * @remarks
   * The business channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The list of custom user properties to set.
   * 
   * This parameter is required.
   */
  properties?: BatchSetUserPropertiesRequestProperties[];
  /**
   * @remarks
   * The list of target users.
   * 
   * This parameter is required.
   */
  users?: BatchSetUserPropertiesRequestUsers[];
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      properties: 'Properties',
      users: 'Users',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      properties: { 'type': 'array', 'itemType': BatchSetUserPropertiesRequestProperties },
      users: { 'type': 'array', 'itemType': BatchSetUserPropertiesRequestUsers },
    };
  }

  validate() {
    if(Array.isArray(this.properties)) {
      $dara.Model.validateArray(this.properties);
    }
    if(Array.isArray(this.users)) {
      $dara.Model.validateArray(this.users);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

