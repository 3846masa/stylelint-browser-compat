/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { dynamic-range-limit: dynamic-range-limit-mix(1); }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 26,
      message: messages.rejected(
        'properties.dynamic-range-limit',
        '"dynamic-range-limit" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/dynamic-range-limit',
      ),
    },
    {
      code: stripIndent`
        #id { dynamic-range-limit: dynamic-range-limit-mix(1); }
      `,
      line: 1,
      column: 28,
      endLine: 1,
      endColumn: 54,
      message: messages.rejected(
        'types.dynamic-range-limit-mix',
        '"dynamic-range-limit-mix()" function',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/dynamic-range-limit-mix',
      ),
    },
    {
      code: stripIndent`
        #id { dynamic-range-limit: dynamic-range-limit-mix(1); }
      `,
      line: 1,
      column: 28,
      endLine: 1,
      endColumn: 54,
      message: messages.rejected(
        'properties.dynamic-range-limit.dynamic-range-limit-mix_values',
        'dynamic-range-limit-mix() values for dynamic-range-limit',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/dynamic-range-limit',
      ),
    },
  ],
});
