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
        features: ['properties.min-inline-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          min-inline-size: auto;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.min-inline-size.auto',
        '"auto" value specified as min-inline-size',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-inline-size',
      ),
    },
  ],
});
