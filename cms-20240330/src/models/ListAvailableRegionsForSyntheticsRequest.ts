// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAvailableRegionsForSyntheticsRequest extends $dara.Model {
  /**
   * @remarks
   * The identifier of the associated service, which is used to filter the regions available for synthetic monitoring. Separate multiple identifiers with commas (`,`). The returned list of regions depends on the service configuration and may be empty.
   * 
   * @example
   * CMS
   */
  relatedService?: string;
  static names(): { [key: string]: string } {
    return {
      relatedService: 'relatedService',
    };
  }

  static types(): { [key: string]: any } {
    return {
      relatedService: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

