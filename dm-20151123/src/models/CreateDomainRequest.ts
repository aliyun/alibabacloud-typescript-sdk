// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDomainRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name. The value must be 1 to 50 characters in length and can contain digits, uppercase letters, lowercase letters, periods (.), and hyphens (-).
   * 
   * This parameter is required.
   * 
   * @example
   * sub.example.com
   */
  domainName?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The selector field in the DomainKeys Identified Mail (DKIM) protocol, which is used to identify a specific public key.
   * Leave this parameter empty. The system automatically generates a value based on the cluster information.
   * If you manually specify a value, for example, if the sending domain name is sub.example.com and the dkimSelector is set to default, the host record is default._domainkey.sub.
   * 
   * Constraints:
   * 1. The value can be up to 60 characters in length.
   * 2. The value must consist of visible characters.
   * 3. The value cannot start with a hyphen (-).
   * 4. The value cannot end with a hyphen (-).
   * 5. The value cannot contain the following characters: _ :;/!*~.@#$%^&()+=[{]}|?<>,"\"\
   * 
   * @example
   * default
   */
  dkimSelector?: string;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      dkimSelector: 'dkimSelector',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      dkimSelector: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

