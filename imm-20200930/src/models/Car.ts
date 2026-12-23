// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Boundary } from "./Boundary";
import { LicensePlate } from "./LicensePlate";


export class Car extends $dara.Model {
  /**
   * @remarks
   * The bounding box of the vehicle.
   */
  boundary?: Boundary;
  /**
   * @remarks
   * The vehicle color. Valid values:
   * 
   * - white: White.
   * 
   * - grey: Grey.
   * 
   * - yellow: Yellow.
   * 
   * - red: Red.
   * 
   * - green: Green.
   * 
   * - blue: Blue.
   * 
   * - black: Black.
   * 
   * - purple: Purple.
   * 
   * - brown: Brown.
   * 
   * @example
   * white
   */
  carColor?: string;
  /**
   * @remarks
   * The confidence level of the vehicle color. The value ranges from 0 (lowest confidence level) to 1 (highest confidence level).
   * 
   * @example
   * 0.604
   */
  carColorConfidence?: number;
  /**
   * @remarks
   * The vehicle type. Valid values:
   * 
   * - car: Car.
   * 
   * - bus: Bus.
   * 
   * - truck: Truck.
   * 
   * - van: Van.
   * 
   * @example
   * van
   */
  carType?: string;
  /**
   * @remarks
   * The confidence level of the vehicle type. The value ranges from 0 (lowest confidence level) to 1 (highest confidence level).
   * 
   * @example
   * 0.516
   */
  carTypeConfidence?: number;
  /**
   * @remarks
   * The confidence level of the vehicle. The value ranges from 0 (lowest confidence level) to 1 (highest confidence level).
   * 
   * @example
   * 0.999
   */
  confidence?: number;
  /**
   * @remarks
   * The list of license plates.
   */
  licensePlates?: LicensePlate[];
  static names(): { [key: string]: string } {
    return {
      boundary: 'Boundary',
      carColor: 'CarColor',
      carColorConfidence: 'CarColorConfidence',
      carType: 'CarType',
      carTypeConfidence: 'CarTypeConfidence',
      confidence: 'Confidence',
      licensePlates: 'LicensePlates',
    };
  }

  static types(): { [key: string]: any } {
    return {
      boundary: Boundary,
      carColor: 'string',
      carColorConfidence: 'number',
      carType: 'string',
      carTypeConfidence: 'number',
      confidence: 'number',
      licensePlates: { 'type': 'array', 'itemType': LicensePlate },
    };
  }

  validate() {
    if(this.boundary && typeof (this.boundary as any).validate === 'function') {
      (this.boundary as any).validate();
    }
    if(Array.isArray(this.licensePlates)) {
      $dara.Model.validateArray(this.licensePlates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

