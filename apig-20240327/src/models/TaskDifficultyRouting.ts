// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TaskDifficultyRoutingTierShares extends $dara.Model {
  /**
   * @remarks
   * The target percentage for the economy tier. Valid values: integers from 0 to 100.
   * 
   * @example
   * 30
   */
  economy?: number;
  /**
   * @remarks
   * The target percentage for the premium tier. Valid values: integers from 0 to 100.
   * 
   * @example
   * 50
   */
  premium?: number;
  /**
   * @remarks
   * The target percentage for the standard tier. Valid values: integers from 0 to 100.
   * 
   * @example
   * 20
   */
  standard?: number;
  static names(): { [key: string]: string } {
    return {
      economy: 'economy',
      premium: 'premium',
      standard: 'standard',
    };
  }

  static types(): { [key: string]: any } {
    return {
      economy: 'number',
      premium: 'number',
      standard: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TaskDifficultyRouting extends $dara.Model {
  /**
   * @remarks
   * The target percentages for the economy, standard, and premium tiers. When specified, all three values must be provided and sum to 100. If omitted, the percentage is equally distributed among the three tiers.
   */
  tierShares?: TaskDifficultyRoutingTierShares;
  static names(): { [key: string]: string } {
    return {
      tierShares: 'tierShares',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tierShares: TaskDifficultyRoutingTierShares,
    };
  }

  validate() {
    if(this.tierShares && typeof (this.tierShares as any).validate === 'function') {
      (this.tierShares as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

