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
        features: ['properties.overflow-clip-margin'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow-clip-margin: padding-box;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.overflow-clip-margin.padding-box',
        '"padding-box" value specified as overflow-clip-margin',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-clip-margin',
      ),
    },
  ],
});
