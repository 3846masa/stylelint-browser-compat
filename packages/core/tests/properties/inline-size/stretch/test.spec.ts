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
        features: ['properties.inline-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          inline-size: stretch;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.inline-size.stretch',
        '"stretch" value specified as inline-size',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inline-size',
      ),
    },
  ],
});
