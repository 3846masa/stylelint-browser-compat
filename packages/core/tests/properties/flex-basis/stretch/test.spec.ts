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
        features: ['properties.flex-basis'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          flex-basis: stretch;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.flex-basis.stretch',
        '"stretch" value specified as flex-basis',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-basis',
      ),
    },
  ],
});
