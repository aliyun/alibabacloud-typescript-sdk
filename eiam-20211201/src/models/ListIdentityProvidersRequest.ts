// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIdentityProvidersRequest extends $dara.Model {
  /**
   * @remarks
   * The direction of the identity provider.
   * 
   * @example
   * pull
   */
  direction?: string;
  /**
   * @remarks
   * Filters identity providers by an exact identity provider type URN. This parameter can be used with Direction. If this parameter is omitted, all visible types are queried.
   * 
   * @example
   * urn:alibaba:idaas:idp:alibaba:dingtalk:orgapp:pull
   */
  identityProviderType?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * idaas_ue2jvisn35ea5lmthk267xxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      direction: 'Direction',
      identityProviderType: 'IdentityProviderType',
      instanceId: 'InstanceId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      identityProviderType: 'string',
      instanceId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

