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
        features: ['properties.dominant-baseline'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          dominant-baseline: text-top;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.dominant-baseline.text-top',
        '"text-top" value specified as dominant-baseline',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/dominant-baseline',
      ),
    },
  ],
});
