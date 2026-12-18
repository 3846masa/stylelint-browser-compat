/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.dynamic-range-limit'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          dynamic-range-limit: no-limit;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.dynamic-range-limit.no-limit',
        '"no-limit" value specified as dynamic-range-limit',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/dynamic-range-limit',
      ),
    },
  ],
});
