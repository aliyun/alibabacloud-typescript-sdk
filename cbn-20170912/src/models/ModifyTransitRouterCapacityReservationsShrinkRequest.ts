// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyTransitRouterCapacityReservationsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can generate the token value on your client and ensure that the value is unique across different requests. The client token can contain only ASCII characters.
   * 
   * > If you do not specify this parameter, the system automatically uses the RequestId of the API request as the client token. The RequestId of each API request may be different.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-001****
   */
  clientToken?: string;
  /**
   * @remarks
   * The deployment sets specified for the capacity reservation.
   */
  deploymentSetsShrink?: string;
  /**
   * @remarks
   * The reserved capacity information for each zone.
   */
  minimumTransitRouterCapacitiesShrink?: string;
  /**
   * @remarks
   * The capacity reservations to be canceled.
   */
  resetCapacityReservationsShrink?: string;
  /**
   * @remarks
   * The transit router instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * tr-bp1su1ytdxtataupl****
   */
  transitRouterId?: string;
  version?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      deploymentSetsShrink: 'DeploymentSets',
      minimumTransitRouterCapacitiesShrink: 'MinimumTransitRouterCapacities',
      resetCapacityReservationsShrink: 'ResetCapacityReservations',
      transitRouterId: 'TransitRouterId',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      deploymentSetsShrink: 'string',
      minimumTransitRouterCapacitiesShrink: 'string',
      resetCapacityReservationsShrink: 'string',
      transitRouterId: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

