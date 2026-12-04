import * as $dara from '@darabonba/typescript';
export declare class SetAgentCreditQuotaRequest extends $dara.Model {
    /**
     * @remarks
     * The list of agent IDs.
     */
    agentIds?: string[];
    /**
     * @remarks
     * The agent type.
     *
     * @example
     * JVSClaw
     */
    agentType?: string;
    /**
     * @remarks
     * The business type.
     *
     * @example
     * BUSINESS
     */
    bizType?: string;
    /**
     * @remarks
     * The credit quota.
     *
     * @example
     * 200
     */
    creditQuota?: number;
    /**
     * @remarks
     * The type of operator scenarios. Valid values:
     * - NaturalMonthlyOwn or not specified: natural monthly exclusive
     * - JzYearlyShare: Jz yearly shared
     * - JzYearlyOwn: Jz yearly exclusive
     *
     * @example
     * NaturalMonthlyOwn
     */
    sceneType?: string;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
