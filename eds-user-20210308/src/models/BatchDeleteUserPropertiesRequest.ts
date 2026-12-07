// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchDeleteUserPropertiesRequestProperties extends $dara.Model {
  /**
   * @remarks
   * The ID of the custom property.
   * 
   * This parameter is required.
   * 
   * @example
   * 30
   */
  propertyId?: number;
  /**
   * @remarks
   * The ID of the custom property value.
   * 
   * This parameter is required.
   * 
   * @example
   * 42
   */
  propertyValueId?: number;
  static names(): { [key: string]: string } {
    return {
      propertyId: 'PropertyId',
      propertyValueId: 'PropertyValueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      propertyId: 'number',
      propertyValueId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchDeleteUserPropertiesRequestUsers extends $dara.Model {
  /**
   * @remarks
   * The ID of the user.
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

export class BatchDeleteUserPropertiesRequest extends $dara.Model {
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
   * The list of custom property values to remove.
   * 
   * This parameter is required.
   */
  properties?: BatchDeleteUserPropertiesRequestProperties[];
  /**
   * @remarks
   * The list of target users.
   * 
   * This parameter is required.
   */
  users?: BatchDeleteUserPropertiesRequestUsers[];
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
      properties: { 'type': 'array', 'itemType': BatchDeleteUserPropertiesRequestProperties },
      users: { 'type': 'array', 'itemType': BatchDeleteUserPropertiesRequestUsers },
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

