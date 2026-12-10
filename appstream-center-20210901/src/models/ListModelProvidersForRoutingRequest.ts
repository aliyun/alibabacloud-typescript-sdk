// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListModelProvidersForRoutingRequest extends $dara.Model {
  /**
   * @remarks
   * The routing scenario. This parameter is case-sensitive. Valid values: Chat and VideoGeneration.
   * 
   * This parameter is required.
   * 
   * @example
   * VideoGeneration
   */
  routingScene?: string;
  static names(): { [key: string]: string } {
    return {
      routingScene: 'RoutingScene',
    };
  }

  static types(): { [key: string]: any } {
    return {
      routingScene: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

